// Live Server에서만 사용하는 회원·객실 예약 저장소
const stateKey='hyatt-preview.data';
const sessionKey='hyatt-preview.member';

function readState() {
  return JSON.parse(localStorage.getItem(stateKey) || '{"members":[],"reservations":[],"nextId":1}');
}

function saveState(state) {
  localStorage.setItem(stateKey,JSON.stringify(state));
}

// 로컬에서도 비밀번호 원문은 저장하지 않고, 가입 때 만든 해시로 확인
async function passwordHash(password,salt) {
  const encoder=new TextEncoder();
  const key=await crypto.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveBits']);
  const result=await crypto.subtle.deriveBits({
    name:'PBKDF2',hash:'SHA-256',salt:encoder.encode(salt),iterations:600000
  },key,256);
  return Array.from(new Uint8Array(result),byte=>byte.toString(16).padStart(2,'0')).join('');
}

function publicMember(member) {
  if (!member) return null;
  const {id,name,email,profile}=member;
  return {id,name,email,profile};
}

function profileValues(fields) {
  const {address='',roomType='',bedType='',roomLocation='',access='',marketing,stayUpdates}=fields;
  return {address,roomType,bedType,roomLocation,access,marketing:Boolean(marketing),stayUpdates:Boolean(stayUpdates)};
}

export async function previewRequest(action,fields={}) {
  let state=readState();
  const member=state.members.find(item=>item.id===localStorage.getItem(sessionKey));
  if (action==='session') return {member:publicMember(member)};

  if (action==='signup') {
    const username=fields.username.trim();
    const email=fields.email.trim();
    const name=fields.name.trim();
    const salt=crypto.randomUUID();
    const hash=await passwordHash(fields.password,salt);
    state=readState();
    if (state.members.some(item=>item.username.toLowerCase()===username.toLowerCase() ||
      item.email.toLowerCase()===email.toLowerCase())) {
      throw new Error('이미 사용 중인 아이디 또는 이메일입니다.');
    }
    state.members.push({id:crypto.randomUUID(),username,email,name,salt,hash,profile:profileValues(fields)});
    saveState(state);
    return {ok:true};
  }

  if (action==='login') {
    const identity=fields.identity.trim().toLowerCase();
    const match=state.members.find(item=>item.username.toLowerCase()===identity || item.email.toLowerCase()===identity);
    if (!match || await passwordHash(fields.password,match.salt)!==match.hash) {
      throw new Error('아이디, 이메일 또는 비밀번호를 확인해 주세요.');
    }
    localStorage.setItem(sessionKey,match.id);
    return {ok:true};
  }

  if (!member) throw new Error('계정에 로그인해 주세요.');
  if (action==='logout') {
    localStorage.removeItem(sessionKey);
    return {ok:true};
  }
  if (action==='profile') {
    const email=fields.email.trim();
    if (state.members.some(item=>item.id!==member.id && item.email.toLowerCase()===email.toLowerCase())) {
      throw new Error('이미 사용 중인 이메일입니다.');
    }
    Object.assign(member,{name:fields.nickname.trim(),email,profile:profileValues(fields)});
    saveState(state);
    return {ok:true};
  }

  const mine=state.reservations.filter(item=>item.owner===member.id);
  if (action==='reservations') {
    const reservations=mine.sort((a,b)=>b.arrival.localeCompare(a.arrival)||Number(b.id)-Number(a.id));
    return {reservations:reservations.map(({owner,...item})=>item)};
  }

  const id=fields.id;
  const selected=mine.find(item=>item.id===id);
  if (action==='cancel') {
    if (!selected || selected.cancelled || selected.arrival<today()) throw new Error('취소할 수 있는 예약이 없습니다.');
    selected.cancelled=true;
    saveState(state);
    return {ok:true};
  }

  if (action==='reserve') {
    if (id && (!selected || selected.cancelled || selected.arrival<today())) throw new Error('변경할 수 있는 예약이 없습니다.');
    const {hotel,room,arrival,departure,guests,...guest}=fields;
    const roomInfo=findRoom(hotel,room);
    if (!validStay({arrival,departure,guests}) || !roomInfo || !fitsParty(roomInfo,guests)) {
      throw new Error('호텔, 객실, 날짜와 인원을 확인해 주세요.');
    }
    const duplicate=mine.some(item=>item.id!==id && !item.cancelled &&
      item.hotel===hotel && item.room===room && item.arrival===arrival &&
      item.departure===departure && item.guests===Number(guests));
    if (duplicate) throw new Error('같은 조건의 예약이 이미 있습니다.');

    const entry={
      id:id || String(state.nextId++),owner:member.id,kind:'stay',
      hotel,room,arrival,departure,guests:Number(guests),guest,nightlyPrice:roomInfo.price,cancelled:false
    };
    if (selected) Object.assign(selected,entry);
    else state.reservations.push(entry);
    saveState(state);
    return {id:entry.id};
  }
  throw new Error('요청을 찾을 수 없습니다.');
}
