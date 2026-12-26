import {
  Baby,
  BookOpen,
  Briefcase,
  Clapperboard,
  ClipboardCheck,
  CodeXml,
  Film,
  FolderOpen,
  GraduationCap,
  HeartPulse,
  Landmark,
  Languages,
  Music,
  School,
  Shapes,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  幼儿启蒙: Baby,
  中小学: School,
  外语学习: Languages,
  考研: GraduationCap,
  考公考编: Landmark,
  考试考证: ClipboardCheck,
  IT编程: CodeXml,
  设计剪辑: Clapperboard,
  职业技能: Briefcase,
  商业财经: TrendingUp,
  艺术音乐: Music,
  健康心理: HeartPulse,
  电子书籍: BookOpen,
  纪录片百科: Film,
  其他学习教育: Shapes,
};

const CATEGORY_INTROS: Record<string, string> = {
  IT编程: '写代码、调试、审查与管理开发环境',
  设计剪辑: '影视剪辑、动效合成与平面设计实操',
  职业技能: '简历面试、办公软件与岗位实操课',
  商业财经: '投资理财、电商运营与商业分析',
  幼儿启蒙: '启蒙动画、识字拼音与亲子共读',
  中小学: '各年级同步课程、习题讲评与升学衔接',
  外语学习: '词汇语法、听力口语与考试真题',
  考研: '公共课与专业课全程班、真题与背诵',
  考公考编: '行测申论、面试与事业单位备考',
  考试考证: '各类职业资格考试网课与题库',
  艺术音乐: '乐器演奏、乐理编曲与绘画基础',
  健康心理: '心理学通识、情绪调节与健身养生',
  电子书籍: '畅销小说、专业教材与经典读物',
  纪录片百科: '自然人文纪录片与通识科普合集',
  其他学习教育: '未归入以上分类的通识与兴趣课',
};

const CATEGORY_HUES = ['226', '168', '24', '265', '340', '190'];

function hueOf(name: string): string {
  let hash = 0;
  for (let index = 0; index < name.length; index += 1) {
    hash = (hash * 31 + name.charCodeAt(index)) % 9973;
  }
  return CATEGORY_HUES[hash % CATEGORY_HUES.length];
}

export function categoryIcon(name: string): LucideIcon {
  return CATEGORY_ICONS[name] ?? FolderOpen;
}

export function categoryIntro(name: string): string {
  return CATEGORY_INTROS[name] ?? '';
}

export function categoryColor(name: string): { solid: string; soft: string } {
  const hue = hueOf(name);
  return {
    solid: `hsl(${hue} 52% 40%)`,
    soft: `hsl(${hue} 72% 95%)`,
  };
}
