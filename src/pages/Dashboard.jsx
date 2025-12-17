import { Box, Flex, Heading } from "@chakra-ui/react";
import SideBar from "@/components/Sidebar";
import NavBar from "@/components/NavBar";

function Dashboard() {
  return (
    <Flex>
      <SideBar />
      <Box flex="1" p="8" bg="grey.100">
        <NavBar />
        <Heading size="2xl" mb="4">
          Dashboard Begin Now
        </Heading>
        <Box p="4" bg="gray.100" borderRadius="md">
          Main Content Area
        </Box>
      </Box>
    </Flex>
  );
}
export default Dashboard;
