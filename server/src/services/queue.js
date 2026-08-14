import {Queue} from 'bullmq'; import IORedis from 'ioredis';
let queue=null; export function getQueue(){if(!queue){const connection=new IORedis(process.env.REDIS_URL||'redis://localhost:6379',{maxRetriesPerRequest:null}); queue=new Queue('certificate-generation',{connection});}return queue;}
