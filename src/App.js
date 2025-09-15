import React from 'react';
import { ChakraProvider, Box, VStack } from '@chakra-ui/react';
import { AlertProvider } from './context/alertContext';
import Header from './components/Header';
import LandingSection from './components/LandingSection';
import ProjectsSection from './components/ProjectsSection';
import ContactMeSection from './components/ContactMeSection';
import Footer from './components/Footer';

function App() {
  return (
    <ChakraProvider>
      <AlertProvider>
        <Box w="full" minH="100vh">
          <Header />
          <VStack spacing={0} w="full">
            <LandingSection />
            <ProjectsSection />
            <ContactMeSection />
          </VStack>
          <Footer />
        </Box>
      </AlertProvider>
    </ChakraProvider>
  );
}

export default App;