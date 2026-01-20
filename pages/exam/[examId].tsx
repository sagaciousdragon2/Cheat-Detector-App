import { Grid } from "@mui/material";
import { GetServerSideProps } from "next";
import { getSession, useSession } from "next-auth/react";
import React, { useEffect, useRef, useState } from "react";
import AppBarExam from "../../components/exam/app-bar-exam";
import ExamButtonsGroup from "../../components/exam/exam-buttons";
import ExamCamera from "../../components/exam/exam-camera";
import QuestionTracker from "../../components/exam/question-tracker";
import QuestionWidget from "../../components/exam/question-widget";
import ExamResults from "../../components/exam/exam-results";
import { getExam } from "../../utils/api/exam-api";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { Exam } from "../../interfaces/exam-models";
import { examActions } from "../../store/exam-store";
import { toast } from "react-toastify";
import {
  getBrowserDocumentHiddenProp,
  getBrowserVisibilityProp,
  getVisibilityEventNames,
  usePageVisibility,
} from "../../utils/app/visibility-event";
import WarningModal from "../../components/exam/exam-modals";
import { useRouter } from "next/router";
import Head from "next/head";
import LoadingBar, { LoadingBarRef } from "react-top-loading-bar";

const TESTING = false;

// TODO (CHEAT DETECTION):
//
// If change tab more than 3 times, submit exam
//
// Disable back button
//
// Save answer keys and timer after every answer selection
// Create new API for it
//
// If user starts exam again without submitting exam, then
// Then load answers and keys
// Only within given time period of exam
//
// Cannot give exam again after submitting
// TODO (UI):
//
// This screen should be full screen
// Timer state changes saved every 30 secs
//
// Block interactions while loading
//

interface ExamPageProps {
  exam: Exam;
  error: string;
  correctAnswers: string[];
}

const ExamPage: React.FC<ExamPageProps> = ({ exam, error, correctAnswers }) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const loadingBarRef: React.Ref<LoadingBarRef> = useRef(null);

  const activeExam = useAppSelector((state) => state.exam.activeExam);

  const [didLeaveExam, setDidLeaveExam] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [examSubmitted, setExamSubmitted] = useState(false);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalData, setModalData] = useState<{
    title: string;
    description: string;
  }>();

  // Load exam into state
  useEffect(() => {
    if (!exam) return;

    dispatch(examActions.setActiveExam(exam));

    return () => {
      dispatch(examActions.clearActiveExam());
    };
  }, [dispatch, exam]);

  // Prevent refresh
  useEffect(() => {
    const beforeUnloadEventHandler = (event: BeforeUnloadEvent) => {
      event.preventDefault();

      const warningMessage = "Are you sure you want to leave the exam?";

      if (event) {
        event.returnValue = warningMessage; // Legacy method for cross browser support
      }

      return warningMessage;
    };

    window.addEventListener("beforeunload", beforeUnloadEventHandler, {
      capture: true,
    });

    return () => {
      window.removeEventListener("beforeunload", beforeUnloadEventHandler, {
        capture: true,
      });
    };
  }, []);

  // Tab change
  useEffect(() => {
    const hiddenProp = getBrowserDocumentHiddenProp();
    const visibilityChangeEventName = getBrowserVisibilityProp();

    const handleVisibilityChange = () => {
      if (document[hiddenProp]) {
        setDidLeaveExam(true);
      } else {
        showModal(
          "WAARNING!",
          "Leaving exam multiple times may be flagged as cheating!"
        );
      }
    };

    document.addEventListener(
      visibilityChangeEventName,
      handleVisibilityChange,
      false
    );

    return () => {
      document.removeEventListener(
        visibilityChangeEventName,
        handleVisibilityChange
      );
    };
  }, []);

  const showModal = (title: string, description: string) => {
    setIsModalVisible(true);
    setModalData({
      title,
      description,
    });
  };

  const hideModel = () => {
    if (!didLeaveExam) {
      return;
    }

    setIsModalVisible(false);
    setModalData({
      title: "",
      description: "",
    });

    dispatch(examActions.increaseTabChangeCount());

    if (activeExam.tabChangeCount > 3) {
      toast("You've changed tab more than 3 times, submiting exam!");
      // TODO: submit exam
    }
  };

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (!activeExam) {
    return <p>Loading...</p>;
  }

  if (activeExam.exam._id !== exam._id) {
    return <p>Error!</p>;
  }

  return (
    <React.Fragment>
      <Head>
        <title>{exam.name}</title>
      </Head>

      <LoadingBar color="#ffffff" ref={loadingBarRef} />

      <AppBarExam
        examName={activeExam.exam.name}
        loadingBarRef={loadingBarRef}
        onEndExam={() => {
          setExamSubmitted(true);
          setShowResults(true);
        }}
      />

      <Grid
        container
        direction="row"
        sx={{
          height: "calc(100% - 4rem)",
        }}
      >
        <Grid item xs={9}>
          <Grid
            container
            direction="column"
            height="100%"
            justifyContent="space-between"
          >
            <Grid item>
              <QuestionWidget />
            </Grid>
            <Grid item>
              <ExamButtonsGroup />
              {/* <p>Exam Leave Count: {activeExam.tabChangeCount}</p> */}
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={3}>
          <Grid
            container
            direction="column"
            height="100%"
            justifyContent="space-between"
          >
            <Grid item>
              <QuestionTracker />
            </Grid>
            <Grid item>
              <ExamCamera />
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      {/* Disabled for testing */}
      {!TESTING && (
        <WarningModal
          open={isModalVisible}
          title={modalData?.title}
          description={modalData?.description}
          onClose={hideModel}
        />
      )}

      <ExamResults
        open={showResults}
        onClose={() => setShowResults(false)}
        questions={activeExam.exam.questions}
        userAnswers={activeExam.answerKeys}
        correctAnswers={correctAnswers}
      />
    </React.Fragment>
  );
};

const getServerSideProps: GetServerSideProps = async (context) => {
  // BYPASS: Removed session check and API call
  const { examId } = context.params;

  const mockExam: Exam = {
    questions: [
      {
        title: "What is the capital of India?",
        options: {
          "0": "Mumbai",
          "1": "New Delhi",
          "2": "Kolkata",
          "3": "Bangalore"
        }
      },
      {
        title: "Which is the largest ocean in the world?",
        options: {
          "0": "Atlantic Ocean",
          "1": "Indian Ocean",
          "2": "Arctic Ocean",
          "3": "Pacific Ocean"
        }
      },
      {
        title: "Who wrote the play 'Romeo and Juliet'?",
        options: {
          "0": "Charles Dickens",
          "1": "William Shakespeare",
          "2": "Jane Austen",
          "3": "Mark Twain"
        }
      },
      {
        title: "What is the largest planet in our solar system?",
        options: {
          "0": "Earth",
          "1": "Mars",
          "2": "Jupiter",
          "3": "Saturn"
        }
      },
      {
        title: "In which year did World War II end?",
        options: {
          "0": "1943",
          "1": "1944",
          "2": "1945",
          "3": "1946"
        }
      },
      {
        title: "What is the currency of Japan?",
        options: {
          "0": "Yuan",
          "1": "Won",
          "2": "Yen",
          "3": "Ringgit"
        }
      },
      {
        title: "Which country is known as the 'Land of the Rising Sun'?",
        options: {
          "0": "China",
          "1": "Japan",
          "2": "Thailand",
          "3": "South Korea"
        }
      },
      {
        title: "What is the smallest country in the world?",
        options: {
          "0": "Monaco",
          "1": "Vatican City",
          "2": "San Marino",
          "3": "Liechtenstein"
        }
      },
      {
        title: "Who painted the Mona Lisa?",
        options: {
          "0": "Vincent van Gogh",
          "1": "Pablo Picasso",
          "2": "Leonardo da Vinci",
          "3": "Michelangelo"
        }
      },
      {
        title: "What is the longest river in the world?",
        options: {
          "0": "Amazon River",
          "1": "Nile River",
          "2": "Yangtze River",
          "3": "Mississippi River"
        }
      }
    ],
    questionCount: 10,
    _id: examId.toString(),
    name: "General Knowledge Quiz",
    startDate: new Date().toISOString(),
    endData: new Date(new Date().getTime() + 60 * 60 * 1000).toISOString(),
    duration: 30,
  };

  // Correct answers: 1=New Delhi, 3=Pacific, 1=Shakespeare, 2=Jupiter, 2=1945, 2=Yen, 1=Japan, 1=Vatican, 2=da Vinci, 1=Nile
  const correctAnswers = ["1", "3", "1", "2", "2", "2", "1", "1", "2", "1"];

  return {
    props: {
      exam: mockExam,
      correctAnswers: correctAnswers,
      error: null,
    },
  };
};

export default ExamPage;
export { getServerSideProps };
