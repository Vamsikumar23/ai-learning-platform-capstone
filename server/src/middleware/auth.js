import jwt from 'jsonwebtoken';
const SECRET=process.env.JWT_SECRET||'dev-secret';
export function signUser(user){return jwt.sign({id:String(user.id),name:user.name,role:user.role},SECRET,{expiresIn:'8h'});}
export function auth(req,res,next){try{req.user=jwt.verify((req.headers.authorization||'').replace(/^Bearer /,''),SECRET);next()}catch{res.status(401).json({error:'Unauthorized'})}}
export const allow=(...roles)=>(req,res,next)=>roles.includes(req.user.role)?next():res.status(403).json({error:'Forbidden',requiredRoles:roles});
