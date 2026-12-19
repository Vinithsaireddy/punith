import { useState } from 'react';
import locobuzzLogo from '@/assets/locobuzz-logo.png';
import nipponIndiaLogo from '@/assets/nippon-india-logo.png';
import { Play, Pause } from 'lucide-react';
import { TeamLanyardRail, type LanyardMember } from '@/components/ui/team-lanyard-rail';
import { experiences, profile } from '@/lib/profile';
const items: LanyardMember[] = experiences.map(job => ({
  id: job.initials, name: job.company, role: job.title, team: job.dates,
  image: job.initials === 'LB' ? locobuzzLogo : nipponIndiaLogo,
  initials: job.initials, bio: job.impact, tone: 1,
  tags: job.current ? ['Current role'] : ['Java', 'Spring Boot', 'Angular'],
  links: [{label:'Email',href:`mailto:${profile.email}`},{label:'LinkedIn',href:profile.linkedin}],
}));
export function WorkExperienceRail() {
  const [autoplay, setAutoplay] = useState(false);
  return <div className="experience-rail-wrapper">
    <p className="rail-instructions">Drag along the rail. Pull a badge down and release. Click to turn it over.</p>
    <TeamLanyardRail items={items} autoplay={autoplay} onAutoplayStop={() => setAutoplay(false)} interval={3200}
      caption="Each badge is a chapter. Pick one to explore."
      labels={{flip:'Click or press Enter to flip · ↓ to tug · ← → to explore',back:'Click again or press Escape to turn back',show:'Show experience'}}
      action={<button type="button" className="rail-tour-button" aria-pressed={autoplay} onClick={() => setAutoplay(v => !v)}>{autoplay ? <Pause size={16}/> : <Play size={16}/>} {autoplay ? 'Pause badge tour' : 'Play badge tour'}</button>}
    />
  </div>;
}
