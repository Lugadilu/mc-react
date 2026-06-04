import { Globe } from 'lucide-react';
import type { TeamMember } from '@/types/index';

interface TeamCardProps {
  member: TeamMember;
}

export default function TeamCard({ member }: TeamCardProps) {
  // Safety guard in case data is missing
  if (!member) return null;

  return (
    <div className="group rounded-2xl bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-2 hover:shadow-lg dark:bg-navy-800">
      {/* Avatar Placeholder */}
      <div className="mx-auto mb-4 h-24 w-24 overflow-hidden rounded-full bg-gradient-to-br from-navy-700 to-navy-600">
        <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-slate-400">
          {member.name?.split(' ').map(n => n[0]).join('') ?? '?'}
        </div>
      </div>
      
      <h3 className="text-lg font-bold text-navy-900 dark:text-white">{member.name}</h3>
      <p className="text-sm font-medium text-accent">{member.role}</p>
      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{member.bio}</p>
      
      <div className="mt-4 flex justify-center gap-3">
        {member.social?.twitter && (
          <a href={member.social.twitter} className="text-slate-400 hover:text-accent">
            <Globe className="h-5 w-5" />
          </a>
        )}
        {member.social?.linkedin && (
          <a href={member.social.linkedin} className="text-slate-400 hover:text-accent">
            <Globe className="h-5 w-5" />
          </a>
        )}
        {member.social?.github && (
          <a href={member.social.github} className="text-slate-400 hover:text-accent">
            <Globe className="h-5 w-5" />
          </a>
        )}
      </div>
    </div>
  );
}
