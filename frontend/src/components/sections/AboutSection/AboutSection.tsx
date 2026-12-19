import { Box, Flex, Image, Stack, Text, Title } from '@mantine/core';
import styles from './AboutSection.module.css';
import testScreenshot from '@/assets/images/portrait.jpeg';

export default function AboutSection() {
  return (
    <section id="about" className={`${styles.aboutSection} flex-row`}>
      <Flex
        className={styles.content}
        direction={{ base: 'column', sm: 'row' }}
        align={{ base: 'flex-start', sm: 'center' }}
        gap="xxl"
      >
        <Stack className={styles.textContainer} flex={1}>
          <Title order={1} fz={30}>
            About Me
          </Title>
          <Text
            fz={'xl'}
            maw="65ch"
            style={{ textWrap: 'pretty', whiteSpace: 'pre-line' }}
          >
            This is just some test text so I can see it in action and judge it
            for that purpose hello hello hello hellohellohelllohehhloeeohe heho
            eh oehe. This is just some test text so I can see it in action and
            judge it for that purpose hello hello hello
            hellohellohelllohehhloeeohe heho eh oehe This is just some test text
            so I can see it in action and judge it for that purpose hello hello
            hello hellohellohelllohehhloeeohe heho eh oeheThis is just some test
            text so I can see it in action and judge it for that purpose hello
            hello hello hellohellohelllohehhloeeohe heho eh oehe
          </Text>
        </Stack>
        <Box className={styles.imageContainer}>
          <Image src={testScreenshot} w={300} radius="lg" alt="Portrait" />
        </Box>
      </Flex>
    </section>
  );
}
