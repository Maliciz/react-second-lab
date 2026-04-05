import React from 'react';
import { Card as MuiCard, CardContent, CardMedia, Typography, Button, Box } from '@mui/material';
import { ArrowRightAlt } from '@mui/icons-material';
import styled from 'styled-components';

/* 
  Styled components for the hover effect and glassmorphism.
  Combining MUI's robust component structure with Tailwind's aesthetics!
*/
const GlareOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    125deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.03) 40%,
    rgba(255, 255, 255, 0.1) 50%,
    rgba(255, 255, 255, 0) 60%,
    rgba(255, 255, 255, 0) 100%
  );
  transform: translateX(-100%);
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 10;
  pointer-events: none;
`;

const GlassCard = styled(MuiCard)`
  && {
    background: rgba(30, 41, 59, 0.6) !important;
    backdrop-filter: blur(12px) !important;
    border: 1px solid rgba(255, 255, 255, 0.08) !important;
    border-radius: 20px !important;
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1) !important;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
    position: relative;
    overflow: hidden;
    height: 100%;
    display: flex;
    flex-direction: column;
    width: 100%;

    &:hover {
      transform: translateY(-8px) scale(1.02) !important;
      border-color: rgba(99, 102, 241, 0.4) !important;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3), 0 0 20px rgba(99, 102, 241, 0.2) !important;
    }

    &:hover ${GlareOverlay} {
      transform: translateX(100%);
    }
  }
`;

const ImageContainer = styled.div`
  position: relative;
  overflow: hidden;
  height: 180px;

  & img {
    transition: transform 0.6s ease;
  }

  ${GlassCard}:hover & img {
    transform: scale(1.1);
  }
`;

const StyledButton = styled(Button)`
  && {
    text-transform: none;
    font-family: 'Outfit', sans-serif;
    font-weight: 500;
    border-radius: 12px;
    padding: 8px 16px;
    transition: all 0.3s ease;
    background: linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%);
    border: 1px solid rgba(99, 102, 241, 0.3);
    color: #e2e8f0;

    &:hover {
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.8) 0%, rgba(139, 92, 246, 0.8) 100%);
      border-color: transparent;
      color: white;
      box-shadow: 0 10px 20px rgba(99, 102, 241, 0.4);
      transform: translateX(4px);
    }
  }
`;

interface CardProps {
  title: string;
  description: string;
  image: string;
}

const Card: React.FC<CardProps> = ({ title, description, image }) => {
  const handleLearnMore = () => {
    alert(`Більше інформації про: ${title}`);
  };

  return (
    <GlassCard>
      <GlareOverlay />
      
      <ImageContainer>
        <CardMedia
          component="img"
          height="180"
          image={image}
          alt={title}
          sx={{ height: '100%', objectFit: 'cover' }}
        />
        {/* Subtle gradient overlay on image */}
        <Box 
          position="absolute" 
          bottom={0} 
          width="100%" 
          height="50%" 
          sx={{ background: 'linear-gradient(to top, rgba(30,41,59,1) 0%, rgba(30,41,59,0) 100%)' }} 
        />
      </ImageContainer>
      
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', pt: 1, pb: '16px !important' }}>
        <Typography 
          gutterBottom 
          variant="h6" 
          component="h2"
          sx={{ 
            fontFamily: "'Outfit', sans-serif", 
            fontWeight: 700,
            color: '#f8fafc',
            mb: 1.5
          }}
        >
          {title}
        </Typography>
        
        <Typography 
          variant="body2" 
          sx={{ 
            color: '#94a3b8', 
            fontFamily: "'Inter', sans-serif",
            lineHeight: 1.6,
            flexGrow: 1,
            mb: 3
          }}
        >
          {description}
        </Typography>
        
        <Box mt="auto">
          <StyledButton 
            onClick={handleLearnMore} 
            endIcon={<ArrowRightAlt />}
            fullWidth
            disableElevation
          >
            Дізнатися більше
          </StyledButton>
        </Box>
      </CardContent>
    </GlassCard>
  );
};

export default Card;
