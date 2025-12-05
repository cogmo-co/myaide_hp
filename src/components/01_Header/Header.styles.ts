import styled from 'styled-components';

export const HeaderContainer = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  background-color: #000000;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  position: sticky;
  top: 0;
  z-index: 100;
`;

export const Logo = styled.img`
  width: 63px;
  height: 63px;
  border-radius: .5em;
`;

export const Title = styled.h1`
  font-size: 2.0em;
  font-weight: 700;
  color: #ffffff;
  margin-left: 12px;
`;

export const LogoWrapper = styled.div`
  display: flex;
  align-items: center;
`;

export const LottieWrapper = styled.div`
  width: 63px;
  height: 63px;
  margin-right: 8px;
`;
