import styled from 'styled-components';

export const DownloadContainer = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 80px 24px;
  background-color: #f8f9fa;
`;

export const DownloadTitle = styled.h2`
  font-size: 36px;
  font-weight: 700;
  color: #333333;
  text-align: center;
  margin-bottom: 16px;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`;

export const DownloadDescription = styled.p`
  font-size: 18px;
  color: #666666;
  text-align: center;
  margin-bottom: 32px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

export const ButtonContainer = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
`;

export const StoreButton = styled.button<{ disabled?: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 28px;
  border: none;
  border-radius: 12px;
  background-color: ${({ disabled }) => (disabled ? '#d1d5db' : '#1a1a2e')};
  color: ${({ disabled }) => (disabled ? '#9ca3af' : '#ffffff')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  opacity: ${({ disabled }) => (disabled ? 0.7 : 1)};
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: ${({ disabled }) => (disabled ? 'none' : 'translateY(-2px)')};
    box-shadow: ${({ disabled }) =>
      disabled ? 'none' : '0 4px 12px rgba(0, 0, 0, 0.15)'};
  }
`;

export const StoreIcon = styled.div`
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 100%;
    height: 100%;
  }
`;

export const StoreText = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

export const StoreLabel = styled.span`
  font-size: 11px;
  font-weight: 400;
  opacity: 0.8;
`;

export const StoreName = styled.span`
  font-size: 18px;
  font-weight: 600;
`;