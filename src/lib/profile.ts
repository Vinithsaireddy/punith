// Editable profile content. Supplied message takes precedence over the résumé.
export const profile = {
  name: 'G Punith Sai Reddy', role: 'Full Stack Developer',
  email: 'punithsaireddy17@gmail.com',
  github: 'https://github.com/Locobuzz-punith',
  linkedin: 'https://www.linkedin.com/in/punith-sai-reddy-99852721b/',
  skills: ['Java & Spring Boot', 'Angular & TypeScript', 'Kafka & event streaming'],
};
export const experiences = [
  {company:'Nippon India', title:'Role details to be added', dates:'Current', impact:'Responsibilities and impact to be added.', initials:'NI', current:true},
  {company:'Locobuzz Solutions', title:'Full Stack Developer', dates:'Jan 2024 — end date to confirm', impact:'Reduced main API response time by 22% across the CX platform.', initials:'LB', current:false},
];
export const projects = [
  {title:'Making events move.', name:'Real-time event pipeline', year:'2026', kind:'Streaming systems', metric:'100+', unit:'events / second', description:'A Kafka and Flink pipeline that enriches ticket events and pushes updates to Angular through server-sent events.', tags:['Java','Kafka','Flink'], detail:'Built a reusable Kafka-to-SSE layer with category-level streams. Batched Angular updates and applied backpressure to keep the interface responsive as events arrive.'},
  {title:'Less admin. More signal.', name:'ChatWithData back-office', year:'2025', kind:'Full-stack product', metric:'~50%', unit:'less manual configuration', description:'A brand management platform connecting 10+ social accounts, with dashboards that load in under two seconds.', tags:['Spring Boot','Angular','SQL'], detail:'Delivered the platform as sole developer, from REST APIs and optimized queries to the Angular interface. Embedded it as a micro-frontend for 3+ enterprise clients.'},
  {title:'A faster working day.', name:'IRCTC support dashboard', year:'2025', kind:'Frontend performance', metric:'35%', unit:'lower render latency', description:'Profiling-led improvements to a busy support dashboard, designed to stay responsive under concurrent ticket loads.', tags:['Angular','RxJS','Jasmine'], detail:'Used OnPush, NgZone.runOutsideAngular, trackBy, and RxJS streams to reduce unnecessary re-renders by 60%. Reported roughly 30% faster overall performance.'},
];
