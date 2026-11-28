import {
  SiPython, SiCplusplus, SiJavascript, SiTypescript, SiGo,
  SiReact, SiNextdotjs, SiTailwindcss,
  SiNodedotjs, SiExpress, SiDjango, SiFastapi, SiOpenapiinitiative,
  SiPostgresql, SiMongodb, SiMysql, SiRedis, SiPrisma,
  SiScikitlearn, SiPandas,
  SiDocker, SiJenkins, SiNginx, SiGit, SiGithub, SiLinux,
  SiLeetcode,
} from 'react-icons/si';
import { Code2, BarChart3, BrainCircuit, Cloud, Database, Zap, Monitor, Network, Boxes } from 'lucide-react';

const iconMap = {
  SiPython, SiCplusplus, SiJavascript, SiTypescript, SiGo,
  SiReact, SiNextdotjs, SiTailwindcss,
  SiNodedotjs, SiExpress, SiDjango, SiFastapi, SiOpenapiinitiative,
  SiPostgresql, SiMongodb, SiMysql, SiRedis, SiPrisma,
  SiScikitlearn, SiPandas,
  SiDocker, SiJenkins, SiNginx, SiGit, SiGithub, SiLinux,
  SiLeetcode,
  // Lucide fallbacks
  BarChart3, BrainCircuit, Cloud, Database, Zap, Monitor, Network, Boxes,
};

export default function SkillIcon({ skill, size = 24, className = '' }) {
  const IconComponent = iconMap[skill.icon];
  if (IconComponent) {
    return (
      <IconComponent
        size={size}
        color={skill.iconColor}
        className={className}
        aria-hidden="true"
      />
    );
  }
  return <Code2 size={size} style={{ color: skill.iconColor || 'var(--accent)' }} className={className} aria-hidden="true" />;
}
