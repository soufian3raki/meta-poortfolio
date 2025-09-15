import React from 'react';
import { Box, HStack, VStack, Image, Heading, Text } from '@chakra-ui/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';

const Card = ({ title, description, imageSrc, url }) => {
  return (
    <Box
      backgroundColor="white"
      borderRadius="lg"
      overflow="hidden"
      boxShadow="lg"
      _hover={{ transform: "scale(1.05)", transition: "0.3s" }}
      w="full"
    >
      <Image src={imageSrc} alt={title} w="full" h={{ base: "200px", md: "250px" }} objectFit="cover" />
      <VStack p={4} align="start" spacing={2} w="full">
        <Heading as="h3" size={{ base: "sm", md: "md" }}>
          {title}
        </Heading>
        <Text fontSize={{ base: "sm", md: "md" }}>{description}</Text>
        <HStack justify="end" w="full">
          <a href={url} target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faArrowRight} size="1x" />
          </a>
        </HStack>
      </VStack>
    </Box>
  );
};

export default Card;