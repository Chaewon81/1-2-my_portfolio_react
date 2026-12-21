const sampleProjectKorean = {
  'Industrial Equipment Project Experience': {
    title: '산업설비 프로젝트 경험',
    summary: '산업설비 기술영업과 프로젝트 조정 경험을 익명화해 소개합니다.',
    role: '사양 검토, 기술·상업 제안, 이해관계자 조정, 납품 후속 업무를 담당했습니다.',
    learning: '엔지니어링 이해와 명확한 소통이 프로젝트 관계자 간 협업에 도움이 됩니다.',
  },
  'Hydrogen & Cryogenic Technology': {
    title: '수소 및 극저온 기술',
    summary: '수소 시설과 극저온 고압 장비 관련 경험입니다.',
    role: '설비 투자·구매 검토, P&ID·HAZOP 검토, 개발 관련 업무를 수행했습니다.',
    learning: '기술 요구사항과 상업적 맥락을 함께 고려하는 경험을 쌓았습니다.',
  },
  'Sales Data Analytics': {
    title: '영업 데이터 분석',
    summary: '영업 및 출하 흐름을 이해하기 쉬운 형태로 정리하는 학습 프로젝트입니다.',
    role: '합성 데이터 또는 공개가 승인된 익명 데이터로 정리·분석·보고를 연습합니다.',
    learning: '명확한 요약이 영업 검토와 의사결정에 어떻게 도움을 주는지 살펴봅니다.',
  },
}

export function projectText(project, field, language) {
  if (language !== 'ko') return project[field] ?? ''
  const explicitTranslation = project[`${field}_ko`]
  if (explicitTranslation) return explicitTranslation
  return sampleProjectKorean[project.title]?.[field] ?? project[field] ?? ''
}
