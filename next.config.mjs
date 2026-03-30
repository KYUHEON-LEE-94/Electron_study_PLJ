/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // 정적 HTML로 추출하겠다는 설정
  assetPrefix: './',
  images: {
    unoptimized: true, // 정적 빌드 시 이미지 최적화 비활성화 (필수)
  },
};

export default nextConfig;