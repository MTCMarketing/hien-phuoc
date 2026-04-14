// ========================
// TYPES (UNCHANGED)
// ========================

import { Form } from '../components/ppm/cms/form-builder/FormBuilderTypes'

export type EmailTemplateData = {
  subject: string
  body: string
  locked?: boolean
}

export type HeaderData = {
  title: string
  mobileTitle: string
  subtitle: string
  backgroundImage: string
  mobileBackgroundImage: string
  published: boolean
  locked?: boolean
}

export type DropdownItem = {
  id: string;
  label: string;
  href: string;
  subItems?: { id: string; label: string; href: string }[];
}

export type NavItem = {
  id: string
  label: string
  href: string
  isDropdown: boolean
  dropdownItems?: DropdownItem[]
}

export type NewsItem = {
  id: string
  slug?: string
  title: string
  subtitle: string
  date: string
  category: string
  image: string
  isFeatured: boolean
  link?: string
  body?: string
}

export type HomeNewsContent = {
  sectionTitle: string
  items: NewsItem[]
  locked?: boolean
}

export type HeaderContent = {
  logoImage: string
  logoVietnamese: string
  logoEnglish: string
  navigationItems: NavItem[]
  locked?: boolean
}

export type ProgramLink = {
  label: string
  href: string
}

export type LectureItem = {
  id: string
  title: string
  subtitle: string
  instructor?: string
  image?: string
  link?: string
}

export type ProgramItem = {
  id: string
  title: string
  description?: string
  links: ProgramLink[]
  lectures: LectureItem[]
  imageUrl: string
  imagePosition?: 'left' | 'right'
}

export type ProgramsContent = {
  items: ProgramItem[]
  locked?: boolean
}

export type SupportItem = {
  id: string
  slug?: string
  title: string
  image: string
  link?: string
  videoId?: string
}

export type SupportColumn = {
  id: string
  title: string
  items: SupportItem[]
}

export type SupportContent = {
  sectionTitle: string
  backgroundImage: string
  mobileBackgroundImage: string
  columns: SupportColumn[]
  locked?: boolean
}

export type ScriptureItem = {
  id: string
  label: string
  href?: string
}

export type ScriptureGroup = {
  id: string
  title?: string
  items: ScriptureItem[]
}

export type ScriptureCard = {
  id: string
  title: string
  groups: ScriptureGroup[]
}

export type ScriptureContent = {
  sectionTitle: string
  backgroundImage: string
  cards: ScriptureCard[]
  locked?: boolean
}

export type FooterLinkItem = {
  id: string
  label: string
  href?: string
}

export type FooterContent = {
  titleDesktop: string
  titleMobile: string
  backgroundImage: string
  logoImage: string
  logoAlt: string
  contact: {
    title: string
    address: string
    phone: string
    email: string
  }
  quickLinks: {
    title: string
    items: FooterLinkItem[]
  }
  social: {
    title: string
    youtube?: string
    facebook?: string
  }
  copyright: string
  creditText: string
  creditLabel: string
  creditLink: string
  fontVersion?: 'v1' | 'v2'
  locked?: boolean
}

export type LoiTuBachContent = {
  title: string
  greeting: string
  image: { src: string; alt: string }
  paragraphs: string[]
  closing: string
  signature: {
    date: string
    organization: string
    role: string
    name: string
  }
  imagePosition?: 'left' | 'right'
  locked?: boolean
}

export type TongChiItem = {
  id: number
  title: string
  description: string
  icon: "handshake" | "ear" | "brain" | "pray"
}

export type BonDaiTongChiContent = {
  title: string
  subtitle: string
  backgroundImage: string
  mobileBackgroundImage: string
  items: TongChiItem[]
  locked?: boolean
}

export type NhanSuGroup = {
  id: string
  title: string
  members: string[]
  mobileBackground: string
}

export type BanNhanSuContent = {
  desktopBackground: string
  groups: NhanSuGroup[]
  locked?: boolean
}

export type GhiDanhFieldText = {
  label: string
  placeholder?: string
}

export type GhiDanhNhapHocContent = {
  title: string
  desktopImage: string
  formId?: string
  form?: Form
  fields: {
    fullName: GhiDanhFieldText
    dharmaName: GhiDanhFieldText
    birthDate: GhiDanhFieldText
    gender: { label: string; male: string; female: string }
    email: GhiDanhFieldText
    phone: GhiDanhFieldText
    program: { label: string; options: { id: string; label: string }[] }
    attendance: { label: string; options: { id: string; label: string }[] }
  }
  submitLabel: string
  locked?: boolean
}

export type KhongGianThienCard = {
  id: string
  title: string
  subtitle: string
  image?: string
}


export type KhongGianThienContent = {
  title: string
  image: { src: string; alt: string }
  quote: string
  cardsHeading: string
  cards: KhongGianThienCard[]
  imagePosition?: 'left' | 'right'
  locked?: boolean
}

export type ThienProgramCard = {
  id: string
  title: string
  subtitle: string
  image?: string
}

export type KhongGianThien12Content = {
  title: string
  quote: string
  image: { src: string; alt: string }
  cardsHeading: string
  cards: ThienProgramCard[]
  imagePosition?: 'left' | 'right'
  locked?: boolean
}

export type FormFieldText = {
  label: string
  placeholder?: string
}

export type GhiDanhThienContent = {
  title: string
  desktopImage: string
  formId?: string
  form?: Form
  fields: {
    fullName: FormFieldText
    dharmaName: FormFieldText
    birthDate: FormFieldText
    gender: { label: string; male: string; female: string }
    email: FormFieldText
    phone: FormFieldText
    program: { label: string; options: { id: string; label: string }[] }
    attendance: { label: string; options: { id: string; label: string }[] }
  }
  submitLabel: string
  locked?: boolean
}

export type ChuongTrinhMeta = {
  duration: string
  schedule: string[]
}

export type ChuongTrinhCurriculum = {
  left: string[]
  right: string[]
}

export type ChuongTrinhSoTrungDangContent = {
  title: string
  image: { src: string; alt: string }
  meta: ChuongTrinhMeta
  curriculum: ChuongTrinhCurriculum
  imagePosition?: 'left' | 'right'
  locked?: boolean
}

export type NienKhoaScheduleItem = {
  id: string
  dayLabel: string
  details: string[]
}

export type NienKhoaScheduleBlock = {
  id: string
  type: 'schedule'
  title: string
  imageDesktop: string
  imageMobile: string
  schedules: {
    heading: string
    items: NienKhoaScheduleItem[]
  }
  imagePosition?: 'left' | 'right'
}

export type NienKhoaCourse = {
  id: string
  title: string
  description: string
}

export type NienKhoaCourseBlock = {
  id: string
  type: 'course'
  title: string
  imageDesktop: string
  courses: NienKhoaCourse[]
  imagePosition?: 'left' | 'right'
}

export type Page4NienKhoaContent = {
  blocks: (NienKhoaScheduleBlock | NienKhoaCourseBlock)[]
  locked?: boolean
}

export type NienKhoaCurriculumColumn = {
  id: string
  items: string[]
}

export type Page4aNienKhoa2022Content = {
  title: string
  imageDesktop: string
  imageMobile: string
  curriculum: {
    left: NienKhoaCurriculumColumn
    right: NienKhoaCurriculumColumn
  }
  imagePosition?: 'left' | 'right'
  locked?: boolean
}

export type Page4bNienKhoa2019Content = {
  title: string
  imageDesktop: string
  imageMobile: string
  curriculum: {
    left: { id: string; items: string[] }
    right: { id: string; items: string[] }
  }
  imagePosition?: 'left' | 'right'
  locked?: boolean
}

export type ChuongTrinhCaoDangContent = {
  title: string
  imageDesktop: string
  meta: { duration: string; schedule: string[] }
  curriculum: { left: string[]; right: string[] }
  imagePosition?: 'left' | 'right'
  locked?: boolean
}

export type CaoDangNienKhoaScheduleItem = {
  id: string
  dayLabel: string
  details: string[]
}

export type CaoDangNienKhoaScheduleBlock = {
  id: string
  type: "schedule"
  title: string
  imageDesktop: string
  imageMobile?: string
  schedules: {
    heading: string
    items: CaoDangNienKhoaScheduleItem[]
  }
  imagePosition?: 'left' | 'right'
}

export type CaoDangNienKhoaCourse = {
  id: string
  title: string
  description: string
}

export type CaoDangNienKhoaCourseBlock = {
  id: string
  type: "course"
  title: string
  imageDesktop: string
  courses: CaoDangNienKhoaCourse[]
  imagePosition?: 'left' | 'right'
}

export type Page5cCaoDangNienKhoaContent = {
  blocks: (CaoDangNienKhoaScheduleBlock | CaoDangNienKhoaCourseBlock)[]
  locked?: boolean
}

export type CaoDangCurriculum = {
  left: string[]
  right: string[]
}

export type Page5eChuongTrinhCaoDangContent = {
  title: string
  imageDesktop: string
  imageMobile: string
  curriculum: CaoDangCurriculum
  imagePosition?: 'left' | 'right'
  locked?: boolean
}

export type Page5fChuongTrinhCaoDangContent = {
  title: string
  imageDesktop: string
  imageMobile: string
  curriculum: { left: string[]; right: string[] }
  imagePosition?: 'left' | 'right'
  locked?: boolean
}

export type Page6aChuyenKhoaATyDamContent = {
  title: string
  image: { src: string; alt: string }
  meta: { duration: string; schedule: string[] }
  curriculum: {
    kosa: { heading: string; items: string[] }
    abhidhamma: { heading: string; items: string[] }
  }
  imagePosition?: 'left' | 'right'
  locked?: boolean
}

export type Page6bNienKhoaContent = {
  blocks: {
    id: string
    type: "schedule" | "course"
    title: string
    imageDesktop: string
    imageMobile?: string
    schedules?: {
      heading: string
      items: { id: string; dayLabel: string; details: string[] }[]
    }
    courses?: {
      id: string
      title: string
      description: string
    }[]
    imagePosition?: 'left' | 'right'
  }[]
  locked?: boolean
}

export type ProgramEFLink = {
  id: string
  label: string
  href: string
}

export type ProgramSectionEFContent = {
  title: string
  images: { desktop: string; mobile: string; alt: string }
  links: ProgramEFLink[]
  locked?: boolean
}

export type UpcomingEventContent = {
  enabled: boolean
  label: string
  title: string
  californiaLabel: string
  californiaSubLabel: string
  californiaDate: string
  vietnamLabel: string
  vietnamSubLabel: string
  vietnamDate: string
  locked?: boolean
}

// ------------------------
// NEW CONTENT TYPES
// ------------------------

export type EducationItem = {
  id: string
  slug: string
  link: string
  title: string
  excerpt: string
  body: string
  date: string
  category: string
  image: string
  isFeatured: boolean
}

export type EducationContent = {
  header: HeaderData
  sectionTitle: string
  items: EducationItem[]
  locked?: boolean
}

export type MusicTrack = {
  id: string
  slug: string
  title: string
  lyrics: string
  composer: string
  musician: string
  arrangement: string
  singer: string
  category: string
  audioFile: string
  imageFile: string
  image: string
}

export type NewsContent = {
  header: HeaderData
  sectionTitle: string
  items: NewsItem[]
  locked?: boolean
}


export type MusicAlbum = {
  id: string
  cateid: number
  name: string
  thumbnail: string
  tracks: MusicTrack[]
}

export type MusicContent = {
  header: HeaderData
  sectionTitle: string
  albums: MusicAlbum[]
  locked?: boolean
}

export type CollectionItem = {
  id: string
  slug: string
  title: string
  description: string
  excerpt: string
  body: string
  category: string
  image: string
  isHot: boolean
  date: string
}

export type ImageBlogItem = {
  id: string
  slug: string
  title: string
  body: string
  image: string
  date: string
  link: string
}

export type GalleriesContent = {
  header: HeaderData
  sectionTitle: string
  collections: CollectionItem[]
  imageBlogs: ImageBlogItem[]
  locked?: boolean
}