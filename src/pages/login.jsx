import {
  Box,
  Button,
  Flex,
  Heading,
  Image,
  Input,
  Stack,
} from "@chakra-ui/react";
import { Field } from "@/components/ui/field";
import SideBar from "@/components/SideBar";

function Login() {
  return (
    <Box
      w="100vw"
      h="100vh"
      bgGradient="to-r"
      gradientFrom="#50DBE2"
      gradientTo="#127089"
    >
      <Flex justify="center" align="center" h="100vh" gap="8">
        <Box
          w="600px"
          h="500px"
          bg="white"
          borderRadius="lg"
          padding="8"
          boxShadow="xl"
          display="flex"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <Stack gap="4" width="full" maxW="400px">
            <Heading
              fontSize="3xl"
              fontWeight="bold"
              textAlign="center"
              color="black"
              letterSpacing="wide"
              mb="2"
            >
              Log In
            </Heading>
            <Field label="Email" fontSize="lg" fontWeight="semibold">
              <Input type="email" placeholder="Enter your email" />
            </Field>
            <Field label="Password" fontSize="lg" fontWeight="semibold">
              <Input type="password" placeholder="Enter your password" />
            </Field>
            <Button
              colorScheme="blue"
              width="full"
              mt="4"
              _hover={{
                bg: "blue.600",
                transform: "scale(1.02)",
                boxShadow: "lg",
              }}
              transition="all 0.2s"
            >
              Sign In
            </Button>
          </Stack>
        </Box>
        <Image src="/src/assets/Mascot.png" w="400px" h="auto"></Image>
      </Flex>
      <SideBar />
    </Box>
  );
}
export default Login;
