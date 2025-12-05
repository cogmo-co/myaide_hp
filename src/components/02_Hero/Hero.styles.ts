import styled, { keyframes } from 'styled-components';

const auroraMove = keyframes`
  0% {
    transform: translate(0, 0) rotate(0deg) scale(1);
  }
  33% {
    transform: translate(30px, -50px) rotate(120deg) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) rotate(240deg) scale(0.9);
  }
  100% {
    transform: translate(0, 0) rotate(360deg) scale(1);
  }
`;

const auroraMove2 = keyframes`
  0% {
    transform: translate(0, 0) rotate(0deg) scale(1);
  }
  33% {
    transform: translate(-40px, 30px) rotate(-120deg) scale(1.2);
  }
  66% {
    transform: translate(50px, -30px) rotate(-240deg) scale(0.85);
  }
  100% {
    transform: translate(0, 0) rotate(-360deg) scale(1);
  }
`;

const auroraMove3 = keyframes`
  0% {
    transform: translate(0, 0) scale(1);
    opacity: 0.5;
  }
  50% {
    transform: translate(20px, -40px) scale(1.15);
    opacity: 0.8;
  }
  100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.5;
  }
`;

export const HeroContainer = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 24px;
  background: #0a0a1a;
  min-height: 80vh;
  overflow: hidden;
  position: relative;

  &::before,
  &::after {
    content: '';
    position: absolute;
    width: 600px;
    height: 600px;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.6;
    pointer-events: none;
  }

  &::before {
    background: linear-gradient(
      180deg,
      rgba(100, 140, 180, 0.5) 0%,
      rgba(80, 120, 170, 0.4) 50%,
      rgba(60, 100, 150, 0.3) 100%
    );
    top: -200px;
    left: -100px;
    animation: ${auroraMove} 15s ease-in-out infinite;
  }

  &::after {
    background: linear-gradient(
      180deg,
      rgba(90, 130, 170, 0.4) 0%,
      rgba(70, 110, 160, 0.5) 50%,
      rgba(50, 90, 140, 0.3) 100%
    );
    bottom: -200px;
    right: -100px;
    animation: ${auroraMove2} 18s ease-in-out infinite;
  }
`;

export const AuroraOrb = styled.div`
  position: absolute;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    rgba(80, 130, 180, 0.4) 0%,
    rgba(100, 150, 200, 0.35) 50%,
    rgba(70, 120, 170, 0.4) 100%
  );
  filter: blur(60px);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: ${auroraMove3} 12s ease-in-out infinite;
  pointer-events: none;
`;

export const HeroTitle = styled.h2`
  font-size: 2.2em;
  font-weight: 700;
  color: #ffffff;
  text-align: center;
  margin-bottom: 16px;

  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

export const HeroDescription = styled.p`
  font-size: 20px;
  color: rgba(255, 255, 255, 0.9);
  text-align: center;
  max-width: 600px;
  margin-bottom: 48px;
  line-height: 1.6;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

export const MobileBreak = styled.br`
  display: none;

  @media (max-width: 475px) {
    display: block;
  }
`;

export const SliderContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 1200px;
  padding: 20px 0;

  .swiper {
    overflow: visible;
    padding-bottom: 40px;
  }

  .swiper-slide {
    transition: transform 0.4s ease, opacity 0.4s ease;
    transform: scale(0.8);
    opacity: 0.5;
  }

  .swiper-slide-active {
    transform: scale(1.15);
    opacity: 1;
    z-index: 10;
  }

  .swiper-pagination-bullet {
    background: rgba(255, 255, 255, 0.4);
  }

  .swiper-pagination-bullet-active {
    background: #ffffff;
  }

  @media (max-width: 768px) {
    max-width: 100%;
    padding: 20px 0;
  }

  @media (max-width: 480px) {
    .swiper-slide {
      transform: scale(0.85);
      opacity: 0.5;
    }

    .swiper-slide-active {
      transform: scale(1.2);
      opacity: 1;
    }
  }

`;

export const SlideItem = styled.div`
  padding: 10px;

  @media (max-width: 480px) {
    padding: 5px;
  }

  @media (max-width: 400px) {
    padding: 0;
  }
`;

export const SlideImage = styled.img`
  width: 100%;
  max-width: 250px;
  margin: 0 auto;
  display: block;
  border-radius: .5rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);

  @media (min-width: 481px) {
    min-width: 200px;
  }

  @media (max-width: 480px) {
    width: 200px;
    min-width: unset;
  }
`;
