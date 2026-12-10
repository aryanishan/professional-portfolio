import {
  SiPython, SiCplusplus, SiJavascript, SiTypescript, SiGo,
  SiReact, SiReactrouter, SiNextdotjs, SiTailwindcss, SiHtml5,
  SiNodedotjs, SiExpress, SiFlask, SiDjango, SiFastapi, SiOpenapiinitiative,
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
  SiNodedotjs, SiExpress, SiFlask, SiDjango, SiFastapi, SiOpenapiinitiative,
  SiJsonwebtokens, SiGoogledrive, SiYoutube,
  SiPostgresql, SiMongodb, SiMysql, SiRedis, SiPrisma, SiSupabase,
  SiScikitlearn, SiPandas,
  SiDocker, SiJenkins, SiNginx, SiGit, SiGithub, SiLinux, SiVercel, SiRender,
  SiLeetcode,
  // Lucide fallbacks
  BarChart3, BrainCircuit, Cloud, Database, Zap,
  Monitor, Network, Boxes, PenTool, FileText, HardDrive,
};

const DARK_COLORS = new Set([
  '#000000', '#181717', '#092E20', '#150458', '#0D3B2E', '#2D3748',
]);

export default function SkillIcon({ skill, size = 24, className = '' }) {
  const IconComponent = iconMap[skill.icon];
  const needsDarkLift = DARK_COLORS.has((skill.iconColor || '').toUpperCase());
  const cls = `${className} ${needsDarkLift ? 'skill-icon--dark-lift' : ''}`.trim();

  if (IconComponent) {
    return (
      <IconComponent
        size={size}
        color={skill.iconColor}
        className={cls}
        aria-hidden="true"
      />
    );
  }
  return <Code2 size={size} style={{ color: skill.iconColor || 'var(--ink)' }} className={cls} aria-hidden="true" />;
}
