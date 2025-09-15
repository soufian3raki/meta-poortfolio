import React from 'react';
import { Box, VStack, Avatar, Text, Heading } from '@chakra-ui/react';

const greeting = "Hello, I am Soufiane!";
const bio1 = "A frontend developer";
const bio2 = "specialised in React";

const LandingSection = () => {
  return (
    <Box
      id="landing-section"
      backgroundColor="#14532d"
      minHeight="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      w="full"
      px={{ base: 4, md: 8 }}
    >
      <VStack spacing={6} w="full" maxW="container.lg">
        <Avatar
          size={{ base: "xl", md: "2xl" }}
          name="Soufiane"
          src="https://i.pravatar.cc/150?img=1"
        />
        <Heading as="h1" size={{ base: "lg", md: "xl" }} color="white" textAlign="center">
          {greeting}
        </Heading>
        <Text fontSize={{ base: "md", md: "lg" }} color="white" textAlign="center">
          {bio1}
        </Text>
        <Text fontSize={{ base: "md", md: "lg" }} color="white" textAlign="center">
          {bio2}
        </Text>
      </VStack>
    </Box>
  );
};

export default LandingSection;