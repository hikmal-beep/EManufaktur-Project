import {
  Box,
  Flex,
  Image,
  Accordion,
  VStack,
  IconButton,
} from "@chakra-ui/react";
import { useState } from "react";
//import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { menuItems } from "./content.js";

function SideBar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Box
      w={collapsed ? "100px" : "300px"}
      h="100vh"
      bg="white"
      padding="8"
      boxShadow="xl"
      display="flex"
      flexDirection="column"
      transition="width 0.3s"
      position="relative"
    >
      <IconButton
        aria-label="Toggle Sidebar"
        position="absolute"
        top="50%"
        right="-16px"
        //transform="translateY(-50%)"
        onClick={() => setCollapsed(!collapsed)}
        zIndex="10"
      >
        <Image
          src={collapsed ? "/src/assets/right.svg" : "/src/assets/left.svg"}
          w="40px"
          h="40px"
        />
      </IconButton>

      <Box width="full" display="flex" justifyContent="center">
        {collapsed ? (
          <Image src="/src/assets/eManufaktur-logo.svg" w="200px" mt="0" />
        ) : (
          <Image src="/src/assets/Logo (Green) 3.png" w="200px" mt="0" />
        )}
      </Box>

      <Box width="full" mt="8">
        <Box
          fontWeight="bold"
          mb="4"
          textAlign={collapsed ? "center" : "left"}
          whiteSpace="nowrap"
        >
          Menu
        </Box>
        <VStack align="stretch" gap="0">
          {menuItems.map((item, index) => (
            <Box key={index}>
              {item.children ? (
                collapsed ? (
                  <Flex
                    align="center"
                    justify="center"
                    p="2"
                    cursor="pointer"
                    _hover={{ bg: "#DCFDF3" }}
                    borderRadius="md"
                  >
                    <Image src={item.icon} w="20px" h="20px" />
                  </Flex>
                ) : (
                  <Accordion.Root collapsible>
                    <Accordion.Item value={item.label} borderBottom="none">
                      <Accordion.ItemTrigger
                        p="2"
                        _hover={{ bg: "#DCFDF3" }}
                        borderRadius="md"
                      >
                        <Flex
                          align="center"
                          gap="3"
                          flex="1"
                          fontWeight="semibold"
                        >
                          <Image src={item.icon} w="20px" h="20px" />
                          {item.label}
                        </Flex>
                        <Accordion.ItemIndicator />
                      </Accordion.ItemTrigger>
                      <Accordion.ItemContent>
                        <Accordion.ItemBody pt="0" pb="2">
                          <VStack align="stretch" pl="10" gap="0">
                            {item.children.map((child, i) => (
                              <Box
                                key={i}
                                p="2"
                                cursor="pointer"
                                _hover={{ bg: "#DCFDF3" }}
                                borderRadius="md"
                              >
                                {child.label}
                              </Box>
                            ))}
                          </VStack>
                        </Accordion.ItemBody>
                      </Accordion.ItemContent>
                    </Accordion.Item>
                  </Accordion.Root>
                )
              ) : (
                <Flex
                  align="center"
                  justify="flex-start"
                  gap="3"
                  p="2"
                  cursor="pointer"
                  _hover={{ bg: "#DCFDF3" }}
                  borderRadius="md"
                  fontWeight="semibold"
                >
                  <Image src={item.icon} w="20px" h="20px" />
                  {!collapsed && item.label}
                </Flex>
              )}
            </Box>
          ))}
        </VStack>
      </Box>
    </Box>
  );
}
export default SideBar;
