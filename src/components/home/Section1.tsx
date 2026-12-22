import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Column, ConstrainedBox, ResponsiveBox, Row } from "@/components/core";
import { FlipWords } from "@/components/common/FlipWords";
import socialLinks from "@/data/socialLinks";
const HomeSection1 = ({
  id,
}: Readonly<{
  id: string;
}>) => {
  return (
    <ResponsiveBox
      classNames="dark:bg-[var(--bgColor)] bg-[var(--bgColor)] pattern-grid min-h-screen items-center justify-center relative overflow-hidden rounded-md"
      id={id}
    >
      <ConstrainedBox classNames="px-4 py-8 pt-24 z-20 items-center justify-center">
        <Column classNames="w-full items-center justify-center">
          <Image
            src="/sabbir-bin-abbas.jpg"
            alt="Sabbir Bin Abbas"
            width={512}
            height={512}
            priority
            className="mb-4 md:mb-6 size-28 sm:size-32 md:size-36 lg:size-40 rounded-full object-cover p-1 border-2 border-[var(--primaryColor)]"
          />
          <h1 className="relative flex w-full flex-col items-center text-center">
            <span className="text-2xl/normal sm:text-3xl/normal md:text-5xl/normal lg:text-6xl/normal xl:text-7xl/normal dark:text-[var(--textColor)] text-[var(--textColor)] font-bold text-center">
              Hi there, I am
            </span>
            <span className="relative flex w-full justify-center">
              <FlipWords
                words={["Sabbir Bin Abbas", "@sabbirba"]}
                className="text-2xl/normal sm:text-3xl/normal md:text-5xl/normal lg:text-6xl/normal xl:text-7xl/normal dark:text-[var(--primaryColor)] text-[var(--primaryColor)] font-bold text-center"
              />
            </span>
          </h1>
          <p className="text-center text-xl font-bold mt-4 dark:text-[var(--textColorLight)] text-[var(--textColorLight)]">
            Full Stack & Mobile Developer
          </p>
          <p className="text-sm/normal md:text-base/normal mt-2 dark:text-[var(--textColorLight)] text-[var(--textColorLight)] text-center max-w-2xl">
            I love building modern web applications, exploring new technologies,
            and sharing knowledge with the community. I build apps and websites
            used by students and non-profits in Bangladesh, including
            PreConnect, the student app for BRAC University.
          </p>
          <div className="mt-8 lg:mt-10 flex flex-col md:flex-row gap-4 items-center justify-center">
            <a
              className="app__outlined_btn min-w-[4rem]"
              href="/resume.pdf"
              target="_blank"
            >
              Resume
            </a>
          </div>
        </Column>
        <div className="mt-8 lg:mt-10 w-full flex flex-col items-center">
          <p className="text-base/6 font-medium">Follow me here</p>

          <Row classNames="mt-2 gap-2">
            {socialLinks.slice(0, 5).map((link, index) => {
              return (
                <Link
                  key={`social-link-${index}`}
                  href={link.url}
                  target="_blank"
                  className="app__outlined_btn rounded-full! p-2! lg:p-3! aspect-square! border-[var(--textColor)]!"
                  aria-label={`${link.name}`}
                >
                  <span className="text-base/6 text-[var(--whiteColor)]">
                    {typeof link.icon === "string" ? null : (
                      <FontAwesomeIcon widthAuto icon={link.icon} />
                    )}
                  </span>
                </Link>
              );
            })}
          </Row>
        </div>
      </ConstrainedBox>
    </ResponsiveBox>
  );
};
export default HomeSection1;
