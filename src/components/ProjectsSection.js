import React from 'react';
import { Box, Heading, SimpleGrid } from '@chakra-ui/react';
import Card from './Card';

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    imageSrc: "https://via.placeholder.com/400x300/FF5733/FFFFFF?text=E-Commerce",
    url: "https://example.com/project1"
  },
  {
    title: "Task Management App",
    description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    imageSrc: "https://via.placeholder.com/400x300/33FF57/FFFFFF?text=Task+App",
    url: "https://example.com/project2"
  },
  {
    title: "Weather Dashboard",
    description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    imageSrc: "https://via.placeholder.com/400x300/3357FF/FFFFFF?text=Weather",
    url: "https://example.com/project3"
  },
  {
    title: "Social Media Clone",
    description: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    imageSrc: "https://via.placeholder.com/400x300/FF33A1/FFFFFF?text=Social+Media",
    url: "https://example.com/project4"
  },
  {
    title: "Portfolio Website",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero.",
    imageSrc: "https://via.placeholder.com/400x300/A133FF/FFFFFF?text=Portfolio",
    url: "https://example.com/project5"
  },
  {
    title: "Blog Platform",
    description: "Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.",
    imageSrc: "https://via.placeholder.com/400x300/FF8C33/FFFFFF?text=Blog",
    url: "https://example.com/project6"
  },
  {
    title: "Fitness Tracker",
    description: "Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta.",
    imageSrc: "https://via.placeholder.com/400x300/33FFA1/FFFFFF?text=Fitness",
    url: "https://example.com/project7"
  },
  {
    title: "Recipe App",
    description: "Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra.",
    imageSrc: "https://via.placeholder.com/400x300/FF3333/FFFFFF?text=Recipe",
    url: "https://example.com/project8"
  }
];

const ProjectsSection = () => {
  return (
    <Box
      id="projects-section"
      backgroundColor="#e53e3e"
      minHeight="100vh"
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      w="full"
      px={{ base: 4, md: 8 }}
      py={8}
    >
      <Heading as="h2" size={{ base: "lg", md: "xl" }} color="white" mb={8} textAlign="center">
        Featured Projects
      </Heading>
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8} w="full" maxW="container.xl">
        {projects.map((project, index) => (
          <Card key={index} {...project} />
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default ProjectsSection;