import type {Express} from 'express';
export const COURSE_URL='https://vibecode101-cyan.vercel.app';
export function registerCourseRedirects(app:Express){
 // Do not forward authenticated write bodies or product cookies across origins.
 app.use(['/api/course','/api/forum'],(req,res)=>{res.status(410).json({error:'The course has moved. Sign in on the course website to continue.',courseUrl:COURSE_URL});});
 app.get(/^\/(course(?:\/.*)?|course-kit\/.*|forum|blog|examples|course\.html|forum\.html|blog\.html|examples\.html)$/,(req,res)=>res.redirect(308,COURSE_URL+req.originalUrl));
}
