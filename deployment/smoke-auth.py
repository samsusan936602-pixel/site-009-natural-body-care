import json, urllib.request, urllib.error, http.cookiejar, secrets, pathlib
base='https://johnvarelix.com'
jar=http.cookiejar.CookieJar()
client=urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))
email='deployment-check-'+secrets.token_hex(6)+'@example.invalid'
password=secrets.token_urlsafe(24)
pathlib.Path('smoke-account.txt').write_text(email,encoding='utf-8')
def request(path,body=None,origin=base):
 data=None if body is None else json.dumps(body).encode()
 req=urllib.request.Request(base+path,data=data,headers={'Content-Type':'application/json','Origin':origin})
 try:
  with client.open(req,timeout=30) as response:return response.status,json.load(response)
 except urllib.error.HTTPError as e:return e.code,json.load(e)
assert request('/api/auth/me')[1]['user'] is None
assert request('/api/auth/register',{'email':email,'password':password,'name':'Deployment verification'},'https://example.invalid')[0]==403
status,data=request('/api/auth/register',{'email':email,'password':password,'name':'Deployment verification'})
assert status==200,(status,data)
cookie=next(c for c in jar if c.name=='jv_session')
assert cookie.secure and cookie.has_nonstandard_attr('HttpOnly') and cookie.get_nonstandard_attr('SameSite')=='lax'
assert request('/api/auth/me')[1]['user']['email']==email
assert request('/api/auth/logout',{})[0]==200
assert request('/api/auth/me')[1]['user'] is None
assert request('/api/auth/login',{'email':email,'password':'wrong-password-123'})[0]==401
assert request('/api/auth/login',{'email':email,'password':password})[0]==200
assert request('/api/auth/register',{'email':email,'password':password})[0]==409
assert request('/api/auth/logout',{})[0]==200
print('PASS: registration, persistent login, wrong-password rejection, duplicate rejection, origin protection, Secure/HttpOnly/SameSite cookie, logout revocation')
