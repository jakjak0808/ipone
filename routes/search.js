const express = require('express');
const router = express.Router();

// 검색 결과 페이지들
const searchPages = {
  'IP14_128G': {
    title: '아이폰 14 128GB 검색 결과 - 엠엔프라이스',
    description: '아이폰 14 128GB 모델의 가격 비교 및 구매 정보를 확인하세요.',
    keywords: '아이폰14, 128GB, 가격비교, 엠엔프라이스'
  },
  'IP16_128G': {
    title: '아이폰 16 128GB 검색 결과 - 엠엔프라이스',
    description: '아이폰 16 128GB 모델의 가격 비교 및 구매 정보를 확인하세요.',
    keywords: '아이폰16, 128GB, 가격비교, 엠엔프라이스'
  },
  'IP16P_256G': {
    title: '아이폰 16 Pro 256GB 검색 결과 - 엠엔프라이스',
    description: '아이폰 16 Pro 256GB 모델의 가격 비교 및 구매 정보를 확인하세요.',
    keywords: '아이폰16프로, 256GB, 가격비교, 엠엔프라이스'
  },
  'IP16PL_128G': {
    title: '아이폰 16 Pro Max 128GB 검색 결과 - 엠엔프라이스',
    description: '아이폰 16 Pro Max 128GB 모델의 가격 비교 및 구매 정보를 확인하세요.',
    keywords: '아이폰16프로맥스, 128GB, 가격비교, 엠엔프라이스'
  },
  'IP16PM_512G': {
    title: '아이폰 16 Pro Max 512GB 검색 결과 - 엠엔프라이스',
    description: '아이폰 16 Pro Max 512GB 모델의 가격 비교 및 구매 정보를 확인하세요.',
    keywords: '아이폰16프로맥스, 512GB, 가격비교, 엠엔프라이스'
  }
};

// 검색 결과 페이지
router.get('/:model', (req, res) => {
  const { model } = req.params;
  const pageInfo = searchPages[model];
  
  if (!pageInfo) {
    return res.status(404).render('404', {
      title: '검색 결과를 찾을 수 없습니다',
      description: '요청하신 검색 결과가 존재하지 않습니다.'
    });
  }
  
  res.render('search', {
    ...pageInfo,
    model: model,
    searchResults: [] // 실제 검색 결과 데이터는 여기에 추가
  });
});

module.exports = router;


