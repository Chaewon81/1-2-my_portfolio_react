import { useEffect, useState } from 'react'
import { LanguageContext } from './languageContext.js'

const copy = {
  en: {
    navAbout: 'About', navProjects: 'Projects', navNew: 'Add project', footer: 'A portfolio connecting engineering experience with technology and continuous learning.',
    homeEyebrow: 'Engineering meets technology', homeTitleA: 'Experience, ', homeTitleB: 'innovation', homeTitleC: ', and continuous growth.', homeLead: 'I connect engineering-based technical sales experience with software, data, and AI learning.', aboutButton: 'About me', exploreButton: 'Explore projects', selected: 'Selected projects', viewAll: 'View all →',
    aboutEyebrow: 'About', aboutTitle: 'Engineering experience, growing digital skills.', aboutLead: 'I am an engineering-based technical sales professional with experience across the Oil & Gas, Petrochemical, Chemical, and Power industries.', whatIDo: 'What I do', aboutText1: 'My work has included technical inquiries and engineering reviews, quotations, commercial discussions, project coordination, and after-sales support for industrial equipment.', aboutText2: 'I am currently expanding my skills in AI, software development, and digital transformation to explore practical ways to solve business problems.', areas: 'Areas of experience', engineering: 'Engineering', engineeringText: 'Heat exchangers, equipment specifications, engineering documentation', sales: 'Technical sales', salesText: 'RFQ, proposals, quotations, customer and EPC coordination',
    projectsEyebrow: 'Selected work & learning', projectsTitle: 'Projects', projectsLead: 'Professional experience and learning projects, described with care.', addProject: 'Add a project', filterAll: 'All', kindProfessional: 'Professional experience', kindLearning: 'Learning project', kindImprovement: 'Work improvement',
    loadingProjects: 'Loading projects…', loadingFeatured: 'Loading featured projects…', loadingProject: 'Loading project…', loadingEdit: 'Loading project for editing…', couldNotLoad: 'Could not load projects.', couldNotLoadOne: 'Could not load this project.', emptyTitle: 'No projects yet', emptyMessage: 'Project examples will appear here when they are added.',
    myRole: 'My role', learningOutcome: 'Learning / outcome', toolsFocus: 'Tools and focus', backProjects: 'Back to projects', editProject: 'Edit project', deleteProject: 'Delete project', deleting: 'Deleting…', deleteConfirm: 'Delete this project? This cannot be undone.', deleted: 'Project deleted.', created: 'Project created.', updated: 'Project updated.',
    editorEyebrow: 'Project editor', editTitle: 'Edit project', createTitle: 'Add a project', requiredNote: 'Fields marked required must be completed.', fieldTitle: 'Project title', fieldSummary: 'Short description', fieldKind: 'Project type', fieldRole: 'My role', fieldLearning: 'Learning / outcome', fieldTools: 'Tools (separate with commas)', enterTitle: 'Enter a project title.', enterSummary: 'Enter a short description.', saving: 'Saving…', saveChanges: 'Save changes', create: 'Create project', cancel: 'Cancel', saveFailed: 'Could not save the project.',
    notFoundEyebrow: '404 · Page not found', notFoundTitle: "This page isn't here.", notFoundText: 'Check the address or return to the portfolio home.', goHome: 'Go home',
  },
  ko: {
    navAbout: '소개', navProjects: '프로젝트', navNew: '프로젝트 추가', footer: '엔지니어링 경험과 기술, 꾸준한 배움을 연결하는 포트폴리오입니다.',
    homeEyebrow: '엔지니어링과 기술의 만남', homeTitleA: '경험, ', homeTitleB: '혁신', homeTitleC: ', 그리고 꾸준한 성장.', homeLead: '엔지니어링 기반 기술영업 경험을 소프트웨어, 데이터, AI 학습과 연결합니다.', aboutButton: '소개 보기', exploreButton: '프로젝트 보기', selected: '대표 프로젝트', viewAll: '모두 보기 →',
    aboutEyebrow: '소개', aboutTitle: '엔지니어링 경험과 디지털 역량을 넓혀갑니다.', aboutLead: '오일·가스, 석유화학, 화학, 발전 산업에서 경험을 쌓은 엔지니어링 기반 기술영업 전문가입니다.', whatIDo: '주요 업무', aboutText1: '산업설비 기술 문의와 엔지니어링 검토, 견적, 상업 협의, 프로젝트 조정, 사후 지원 업무를 수행해 왔습니다.', aboutText2: '현재 AI, 소프트웨어 개발, 디지털 전환을 배우며 비즈니스 문제를 해결하는 실용적인 방법을 찾고 있습니다.', areas: '경험 분야', engineering: '엔지니어링', engineeringText: '열교환기, 장비 사양, 엔지니어링 문서', sales: '기술영업', salesText: 'RFQ, 제안서, 견적, 고객 및 EPC 협의',
    projectsEyebrow: '업무 경험과 학습', projectsTitle: '프로젝트', projectsLead: '업무 경험과 학습 프로젝트를 소개합니다.', addProject: '프로젝트 추가', filterAll: '전체', kindProfessional: '업무 경험', kindLearning: '학습 프로젝트', kindImprovement: '업무 개선',
    loadingProjects: '프로젝트를 불러오는 중…', loadingFeatured: '대표 프로젝트를 불러오는 중…', loadingProject: '프로젝트를 불러오는 중…', loadingEdit: '수정할 프로젝트를 불러오는 중…', couldNotLoad: '프로젝트를 불러오지 못했습니다.', couldNotLoadOne: '프로젝트를 불러오지 못했습니다.', emptyTitle: '아직 프로젝트가 없습니다', emptyMessage: '프로젝트를 추가하면 여기에 표시됩니다.',
    myRole: '담당 역할', learningOutcome: '배운 점 / 결과', toolsFocus: '사용 기술과 주요 내용', backProjects: '프로젝트 목록', editProject: '프로젝트 수정', deleteProject: '프로젝트 삭제', deleting: '삭제 중…', deleteConfirm: '이 프로젝트를 삭제할까요? 삭제하면 되돌릴 수 없습니다.', deleted: '프로젝트를 삭제했습니다.', created: '프로젝트를 등록했습니다.', updated: '프로젝트를 수정했습니다.',
    editorEyebrow: '프로젝트 편집', editTitle: '프로젝트 수정', createTitle: '프로젝트 등록', requiredNote: '* 표시된 항목은 꼭 입력해주세요.', fieldTitle: '프로젝트 제목', fieldSummary: '간단한 설명', fieldKind: '프로젝트 유형', fieldRole: '담당 역할', fieldLearning: '배운 점 / 결과', fieldTools: '사용 기술 (쉼표로 구분)', enterTitle: '프로젝트 제목을 입력해주세요.', enterSummary: '간단한 설명을 입력해주세요.', saving: '저장 중…', saveChanges: '수정 내용 저장', create: '프로젝트 등록', cancel: '취소', saveFailed: '프로젝트를 저장하지 못했습니다.',
    notFoundEyebrow: '404 · 페이지를 찾을 수 없음', notFoundTitle: '페이지가 없습니다.', notFoundText: '주소를 확인하거나 포트폴리오 홈으로 돌아가세요.', goHome: '홈으로',
  },
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('portfolio-language') || 'en')
  useEffect(() => { document.documentElement.lang = language }, [language])
  function chooseLanguage(nextLanguage) {
    localStorage.setItem('portfolio-language', nextLanguage)
    setLanguage(nextLanguage)
    document.documentElement.lang = nextLanguage
  }
  const t = (key) => copy[language]?.[key] ?? copy.en[key] ?? key
  return <LanguageContext.Provider value={{ language, setLanguage: chooseLanguage, t }}>{children}</LanguageContext.Provider>
}
