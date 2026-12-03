import {
  SiPython, SiCplusplus, SiJavascript, SiTypescript, SiGo,
  SiReact, SiReactrouter, SiNextdotjs, SiTailwindcss, SiHtml5,
  SiNodedotjs, SiExpress, SiDjango, SiFastapi, SiOpenapiinitiative,
  SiJsonwebtokens, SiGoogledrive, SiYoutube,
  SiPostgresql, SiMongodb, SiMysql, SiRedis, SiPrisma, SiSupabase,
  SiScikitlearn, SiPandas,
  SiDocker, SiJenkins, SiNginx, SiGit, SiGithub, SiLinux, SiVercel, SiRender,
  SiLeetcode,
} from 'react-icons/si';
import {
  Code2, BarChart3, BrainCircuit, Cloud, Database, Zap,
  Monitor, Network, Boxes, PenTool, FileText, HardDrive,
} from 'lucide-react';

const iconMap = {
  SiPython, SiCplusplus, SiJavascript, SiTypescript, SiGo,
  SiReact, SiReactrouter, SiNextdotjs, SiTailwindcss, SiHtml5,
  SiNodedotjs, SiExpress, SiDjango, SiFastapi, SiOpenapiinitiative,
  SiJsonwebtokens, SiGoogledrive, SiYoutube,
  SiPostgresql, SiMongodb, SiMysql, SiRedis, SiPrisma, SiSupabase,
  SiScikitlearn, SiPandas,
  SiDocker, SiJenkins, SiNginx, SiGit, SiGithub, SiLinux, SiVercel, SiRender,
  SiLeetcode,
  // Lucide fallbacks
  BarChart3, BrainCircuit, Cloud, Database, Zap,
  Monitor, Network, Boxes, PenTool, FileText, HardDrive,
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
