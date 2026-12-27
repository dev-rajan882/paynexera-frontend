'use strict';
const googleButton=document.querySelector('#google-login'),message=document.querySelector('#login-message'),localForm=document.querySelector('#local-login');
const errors={
 setup_required:'Login is not configured yet. Set the Google client and allowed email, session secret, and Firebase web API key/project in .env (see README).',
 firebase_setup_required:'Firebase Authentication is not configured for this client. Enable Google provider, confirm the Web API key and authorized domains/client ID.',
 firebase_user_disabled:'This Firebase account is disabled. Contact your merchant administrator.',
 firebase_account_conflict:'An account already exists with another sign-in method. Resolve it in Firebase Authentication before signing in.',
 firebase_provider_rejected:'Firebase rejected the Google credential. Check the Google OAuth client ID and Firebase Google provider or safelist configuration.',
 firebase_invalid_identity:'Firebase identity verification failed. Check that the API key belongs to the configured Firebase project.',
 firebase_unavailable:'Firebase sign-in could not complete. Check the Firebase project configuration or retry.',
 account_not_allowed:'This Google account is not authorized for the merchant dashboard. Choose an approved account.',
 invalid_state:'The sign-in request expired or was already used. Start again.',
 invalid_identity:'Google identity could not be verified. Please try signing in again.',
 google_unavailable:'Google sign-in could not complete. Check your configuration or retry.',
 cancelled:'Google sign-in was cancelled. You can try again.',
 login_failed:'Sign-in could not complete. Please try again.',
 session_expired:'Your session ended. Sign in again to continue.'
};
function notice(text){message.textContent=text;message.hidden=false;}
const code=new URLSearchParams(location.search).get('error');
if(code&&Object.hasOwn(errors,code))notice(errors[code]);
async function initialize(){
 try{
  const r=await fetch('/api/auth/session',{cache:'no-store',credentials:'same-origin'}),state=await r.json();
  if(!r.ok)throw Error();
  if(state.authenticated){location.replace('/');return;}
  if(state.accountMode==='public'){document.querySelector('#login-title').textContent='Your merchant workspace.';document.querySelector('#account-access-title').textContent='Create your own account';document.querySelector('#account-access-copy').textContent='Sign in with Google to create your private merchant workspace.';}
  if(state.mode==='firebase')document.querySelector('#auth-provider-label').textContent='Firebase Authentication · Google';
  if(state.mode==='local-key'){
   googleButton.hidden=true;localForm.hidden=false;
   if(!code)notice('Local sandbox test mode. Google authentication is not active in this mode.');
  }else if(state.configured){googleButton.disabled=false;}
  else{notice(errors.setup_required);}
 }catch{notice('Cannot connect to the gateway. Restart the server and refresh this page.');}
}
googleButton.addEventListener('click',()=>{if(!googleButton.disabled){googleButton.disabled=true;location.assign('/auth/login/google');}});
localForm.addEventListener('submit',async event=>{
 event.preventDefault();const button=localForm.querySelector('button');button.disabled=true;
 try{
  const key=new FormData(localForm).get('key');const r=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key})});const result=await r.json();
  if(!r.ok){notice(result.error||'Sign-in failed.');return;}
  location.replace('/');
 }catch{notice('Unable to sign in. Check the server.');}finally{button.disabled=false;}
});
initialize();
