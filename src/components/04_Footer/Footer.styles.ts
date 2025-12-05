import styled from 'styled-components';

export const FooterContainer = styled.footer`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 24px;
  background-color: #333333;
  color: #ffffff;
`;

export const CompanyName = styled.h3`
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
`;

export const CompanyInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
`;

export const InfoText = styled.p`
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  text-align: center;
`;

export const Copyright = styled.p`
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
`;
