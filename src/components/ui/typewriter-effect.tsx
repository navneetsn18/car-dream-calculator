"use client";

import { cn } from "@/lib/utils";
import { motion, useAnimate, useInView } from "motion/react";
import { useEffect, useState } from "react";

export const TypewriterEffect = ({
  words,
  className,
  cursorClassName,
}: {
  words: {
    text: string;
    className?: string;
  }[];
  className?: string;
  cursorClassName?: string;
}) => {
  // split text inside of words into array of characters
  const wordsArray = words.map((word) => {
    return {
      ...word,
      text: word.text.split(""),
    };
  });

  const [scope, animate] = useAnimate();
  const isInView = useInView(scope);
  useEffect(() => {
    if (isInView) {
      animate(
        "span",
        {
          display: "inline-block",
          opacity: 1,
          width: "fit-content",
        },
        {
          duration: 0.3,
          delay: 0.1,
          ease: "easeInOut",
        }
      );
    }
  }, [isInView]);

  const renderWords = () => {
    return (
      <motion.div ref={scope} className="inline">
        {wordsArray.map((word, idx) => {
          return (
            <div key={`word-${idx}`} className="inline-block">
              {word.text.map((char, index) => (
                <motion.span
                  initial={{}}
                  key={`char-${index}`}
                  className={cn(
                    `dark:text-white text-black opacity-0 hidden`,
                    word.className
                  )}
                >
                  {char}
                </motion.span>
              ))}
              &nbsp;
            </div>
          );
        })}
      </motion.div>
    );
  };
  return (
    <div
      className={cn(
        "text-base sm:text-xl md:text-2xl lg:text-3xl font-bold text-center",
        className
      )}
    >
      {renderWords()}
      <motion.span
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 0.8,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className={cn(
          "inline-block rounded-sm w-[4px] h-4 md:h-6 lg:h-8 bg-blue-500",
          cursorClassName
        )}
      ></motion.span>
    </div>
  );
};

export const TypewriterEffectSmooth = ({
  words,
  className,
  cursorClassName,
  typeSpeed = 50,
  deleteSpeed = 30,
  delayBetweenWords = 2000,
}: {
  words: {
    text: string;
    className?: string;
  }[];
  className?: string;
  cursorClassName?: string;
  typeSpeed?: number;
  deleteSpeed?: number;
  delayBetweenWords?: number;
}) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isWaiting, setIsWaiting] = useState(false);

  const isInView = useInView({ margin: "0px 0px -50% 0px" } as any);

  useEffect(() => {
    if (!isInView) return;

    const currentWord = words[currentWordIndex];
    const fullText = currentWord.text;

    if (isWaiting) {
      const waitTimer = setTimeout(() => {
        setIsWaiting(false);
        setIsDeleting(true);
      }, delayBetweenWords);
      return () => clearTimeout(waitTimer);
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        if (currentText.length < fullText.length) {
          setCurrentText(fullText.slice(0, currentText.length + 1));
        } else {
          setIsWaiting(true);
        }
      } else {
        // Deleting
        if (currentText.length > 0) {
          setCurrentText(currentText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, isDeleting ? deleteSpeed : typeSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, isWaiting, currentWordIndex, words, typeSpeed, deleteSpeed, delayBetweenWords, isInView]);

  const renderText = () => {
    const currentWord = words[currentWordIndex];
    
    return (
      <span className={cn("dark:text-white text-black", currentWord.className)}>
        {currentText}
      </span>
    );
  };

  return (
    <div className={cn("flex items-center justify-center my-6", className)}>
      <div className="overflow-hidden">
        <div
          className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-bold min-h-[1.5em] flex items-center"
          style={{
            whiteSpace: "nowrap",
          }}
        >
          {renderText()}
        </div>
      </div>
      <motion.span
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 0.8,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className={cn(
          "block rounded-sm w-[2px] sm:w-[3px] h-4 sm:h-5 md:h-6 lg:h-7 xl:h-8 bg-blue-500 ml-1",
          cursorClassName
        )}
      ></motion.span>
    </div>
  );
};

// Alternative version that cycles through the entire sentence
export const TypewriterEffectCycling = ({
  words,
  className,
  cursorClassName,
  typeSpeed = 100,
  deleteSpeed = 50,
  delayAfterType = 2000,
  delayAfterDelete = 1000,
}: {
  words: {
    text: string;
    className?: string;
  }[];
  className?: string;
  cursorClassName?: string;
  typeSpeed?: number;
  deleteSpeed?: number;
  delayAfterType?: number;
  delayAfterDelete?: number;
}) => {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isWaiting, setIsWaiting] = useState(false);
  const [waitingAfterDelete, setWaitingAfterDelete] = useState(false);
  
  // Create full text with spaces included
  const fullText = words.map(word => word.text).join(" ");

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isWaiting) {
      timer = setTimeout(() => {
        setIsWaiting(false);
        setIsDeleting(true);
      }, delayAfterType);
    } else if (waitingAfterDelete) {
      timer = setTimeout(() => {
        setWaitingAfterDelete(false);
      }, delayAfterDelete);
    } else if (!isDeleting && !waitingAfterDelete) {
      if (displayText.length < fullText.length) {
        timer = setTimeout(() => {
          setDisplayText(fullText.slice(0, displayText.length + 1));
        }, typeSpeed);
      } else {
        setIsWaiting(true);
      }
    } else if (isDeleting) {
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, deleteSpeed);
      } else {
        setIsDeleting(false);
        setWaitingAfterDelete(true);
      }
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [displayText, isDeleting, isWaiting, waitingAfterDelete, fullText, typeSpeed, deleteSpeed, delayAfterType, delayAfterDelete]);

  const renderStyledText = () => {
    const result: JSX.Element[] = [];
    let charIndex = 0;
    
    words.forEach((word, wordIdx) => {
      const wordLength = word.text.length;
      const wordEndIndex = charIndex + wordLength;
      
      // Check if this word should be visible (at least partially)
      if (displayText.length > charIndex) {
        const visibleChars = Math.min(displayText.length - charIndex, wordLength);
        const visibleText = word.text.slice(0, visibleChars);
        
        if (visibleText) {
          result.push(
            <span key={wordIdx} className={cn("", word.className)}>
              {visibleText}
            </span>
          );
        }
      }
      
      charIndex += wordLength;
      
      // Add space if not the last word and space should be visible
      if (wordIdx < words.length - 1) {
        if (displayText.length > charIndex) {
          result.push(
            <span key={`space-${wordIdx}`} className="">
              &nbsp;
            </span>
          );
        }
        charIndex += 1; // for the space
      }
    });
    
    return result;
  };

  return (
    <div className={cn("my-6", className)}>
      <div className="min-h-[4rem] flex items-center justify-center">
        <div className="font-inter font-medium text-xl sm:text-2xl md:text-3xl leading-relaxed max-w-4xl text-center tracking-wide">
          <div className="flex flex-wrap items-center justify-center gap-0">
            {renderStyledText()}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              className={cn(
                "inline-block rounded-sm w-[3px] h-7 sm:h-8 md:h-9 bg-blue-500 ml-1",
                cursorClassName
              )}
            />
          </div>
        </div>
      </div>
    </div>
  );
};