import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Box,
  Button,
  FormControl,
  FormErrorMessage,
  Input,
  Select,
  Textarea,
  VStack,
  Heading,
} from '@chakra-ui/react';
import useSubmit from '../hooks/useSubmit';
import { useAlertContext } from '../context/alertContext';

const ContactMeSection = () => {
  const { isLoading, response, submit } = useSubmit();
  const { onOpen } = useAlertContext();

  const formik = useFormik({
    initialValues: {
      firstName: '',
      email: '',
      type: 'hireMe',
      comment: '',
    },
    onSubmit: (values) => {
      submit('/api/contact', values);
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required('Required'),
      email: Yup.string().email('Invalid email address').required('Required'),
      type: Yup.string(),
      comment: Yup.string().min(25, 'Must be at least 25 characters').required('Required'),
    }),
  });

  React.useEffect(() => {
    if (response) {
      if (response.type === 'success') {
        onOpen('Success', `Thanks for your submission ${formik.values.firstName}, we will get back to you shortly!`);
        formik.resetForm();
      } else {
        onOpen('Error', response.message);
      }
    }
  }, [response, onOpen, formik]);

  return (
    <Box
      id="contactme-section"
      backgroundColor="#2d3748"
      minHeight="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      w="full"
      px={{ base: 4, md: 8 }}
      py={8}
    >
      <VStack spacing={6} w="full" maxW="container.md">
        <Heading as="h2" size={{ base: "lg", md: "xl" }} color="white" textAlign="center">
          Contact Me
        </Heading>
        <form onSubmit={formik.handleSubmit} style={{ width: '100%' }}>
          <VStack spacing={4} w="full">
            <FormControl isInvalid={formik.touched.firstName && formik.errors.firstName}>
              <Input
                {...formik.getFieldProps('firstName')}
                placeholder="Name"
                bg="white"
              />
              <FormErrorMessage>{formik.errors.firstName}</FormErrorMessage>
            </FormControl>
            <FormControl isInvalid={formik.touched.email && formik.errors.email}>
              <Input
                {...formik.getFieldProps('email')}
                type="email"
                placeholder="Email"
                bg="white"
              />
              <FormErrorMessage>{formik.errors.email}</FormErrorMessage>
            </FormControl>
            <FormControl>
              <Select {...formik.getFieldProps('type')} bg="white">
                <option value="hireMe">Hire Me</option>
                <option value="openSource">Open Source</option>
                <option value="other">Other</option>
              </Select>
            </FormControl>
            <FormControl isInvalid={formik.touched.comment && formik.errors.comment}>
              <Textarea
                {...formik.getFieldProps('comment')}
                placeholder="Your message"
                bg="white"
                rows={4}
              />
              <FormErrorMessage>{formik.errors.comment}</FormErrorMessage>
            </FormControl>
            <Button
              type="submit"
              colorScheme="blue"
              isLoading={isLoading}
              loadingText="Submitting"
            >
              Submit
            </Button>
          </VStack>
        </form>
      </VStack>
    </Box>
  );
};

export default ContactMeSection;