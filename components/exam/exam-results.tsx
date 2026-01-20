import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Box,
    List,
    ListItem,
    ListItemText,
    Chip,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import React from "react";
import { useRouter } from "next/router";

interface ExamResultsProps {
    open: boolean;
    onClose: () => void;
    questions: any[];
    userAnswers: string[];
    correctAnswers: string[];
}

const ExamResults: React.FC<ExamResultsProps> = ({
    open,
    onClose,
    questions,
    userAnswers,
    correctAnswers,
}) => {
    const router = useRouter();

    const calculateScore = () => {
        let correct = 0;
        userAnswers.forEach((answer, index) => {
            if (answer === correctAnswers[index]) {
                correct++;
            }
        });
        return correct;
    };

    const score = calculateScore();
    const percentage = ((score / questions.length) * 100).toFixed(1);

    const handleBackToDashboard = () => {
        router.push("/dashboard");
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="md"
            fullWidth
            PaperProps={{
                sx: {
                    background: "linear-gradient(135deg, #E8DCC4 0%, #C9B99B 100%)",
                    borderRadius: "16px",
                },
            }}
        >
            <DialogTitle
                sx={{
                    background: "linear-gradient(135deg, #6B8E23 0%, #8B4513 100%)",
                    color: "white",
                    fontWeight: 600,
                    fontSize: "1.5rem",
                }}
            >
                Exam Results - Submitted Successfully! 🎉
            </DialogTitle>

            <DialogContent sx={{ mt: 2 }}>
                <Box
                    sx={{
                        textAlign: "center",
                        mb: 3,
                        p: 2,
                        background: "linear-gradient(135deg, #6B8E23 0%, #8B4513 100%)",
                        borderRadius: "12px",
                        color: "white",
                    }}
                >
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        {score} / {questions.length}
                    </Typography>
                    <Typography variant="h6" sx={{ mt: 1 }}>
                        Score: {percentage}%
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1, opacity: 0.9 }}>
                        {parseFloat(percentage) >= 70 ? "Great job! 🌟" : parseFloat(percentage) >= 50 ? "Good effort! 👍" : "Keep practicing! 💪"}
                    </Typography>
                </Box>

                <List>
                    {questions.map((question, index) => {
                        const isCorrect = userAnswers[index] === correctAnswers[index];
                        const userAnswer = userAnswers[index];
                        const correctAnswer = correctAnswers[index];

                        return (
                            <ListItem
                                key={index}
                                sx={{
                                    mb: 2,
                                    flexDirection: "column",
                                    alignItems: "flex-start",
                                    background: isCorrect
                                        ? "rgba(107, 142, 35, 0.1)"
                                        : "rgba(139, 69, 19, 0.1)",
                                    borderRadius: "12px",
                                    border: `2px solid ${isCorrect ? "#6B8E23" : "#8B4513"
                                        }`,
                                    padding: "1rem",
                                }}
                            >
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        width: "100%",
                                        mb: 1,
                                    }}
                                >
                                    {isCorrect ? (
                                        <CheckCircleIcon sx={{ color: "#6B8E23", mr: 1 }} />
                                    ) : (
                                        <CancelIcon sx={{ color: "#8B4513", mr: 1 }} />
                                    )}
                                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                        Question {index + 1}: {question.title}
                                    </Typography>
                                </Box>

                                <Box sx={{ width: "100%", pl: 4 }}>
                                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                                        <strong>Your Answer:</strong>{" "}
                                        {userAnswer !== null && userAnswer !== undefined
                                            ? question.options[userAnswer]
                                            : "Not answered"}
                                        {!isCorrect && userAnswer !== null && (
                                            <Chip
                                                label="Wrong"
                                                size="small"
                                                sx={{
                                                    ml: 1,
                                                    background: "#8B4513",
                                                    color: "white",
                                                }}
                                            />
                                        )}
                                    </Typography>
                                    {!isCorrect && (
                                        <Typography
                                            variant="body2"
                                            sx={{ color: "#6B8E23", fontWeight: 600 }}
                                        >
                                            <strong>Correct Answer:</strong>{" "}
                                            {question.options[correctAnswer]}
                                        </Typography>
                                    )}
                                </Box>
                            </ListItem>
                        );
                    })}
                </List>
            </DialogContent>

            <DialogActions sx={{ p: 2, gap: 2 }}>
                <Button
                    onClick={handleBackToDashboard}
                    variant="contained"
                    sx={{
                        background: "linear-gradient(135deg, #6B8E23 0%, #8B4513 100%)",
                        color: "white",
                        fontWeight: 600,
                        padding: "0.6rem 2rem",
                        borderRadius: "10px",
                        "&:hover": {
                            background: "linear-gradient(135deg, #8B4513 0%, #6B8E23 100%)",
                        },
                    }}
                >
                    Back to Dashboard
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ExamResults;
