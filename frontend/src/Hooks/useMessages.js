import { useState } from "react";
import toast from "react-hot-toast";

export const useMessages = () => {
    const [messages, setMessages] = useState(
        JSON.parse(localStorage.getItem("messages")) || [],
    );
    const [approvedMessages, setApprovedMessages] = useState(() =>
        JSON.parse(localStorage.getItem("approvedessages")) || [],
    );

    const getApprovedMessage = () => {
        const app = messages.filter((msg) => msg.status === "approved");
        setApprovedMessages(app);
        localStorage.setItem("approvedessages", JSON.stringify(app));
    };

    // get all messages

    // create message
    const createMessage = (message) => {
        try {
            if (!message.name || !message.feedback) {
                toast.error("please enter your name and message");
                return;
            }
            const newMessage = {
                name: message.name,
                email: message.email,
                feedback: message.feedback,
                rating: message.rating,
                id: Date.now(),
                status: "pending",
            };
            const newMesasges = [...messages, newMessage];
            setMessages(newMesasges);
            localStorage.setItem("messages", JSON.stringify(newMesasges));
            toast.success(
                "your feedback was sent to the modertor, and we will contact with you soon",
            );
        } catch (error) {
            console.log(error);
        }
    };
    const updateMessageStatus = (id, newStatus) => {
        try {
            const newMessages = messages.map((msg) =>
                msg.id === id ? { ...msg, status: newStatus } : msg,
            );
            setMessages(newMessages);
            localStorage.setItem("messages", JSON.stringify(newMessages));
            toast.success(`message ${newStatus} successfully`);
        } catch (error) {
            console.log(error);
        }
    };
    // getApprovedMessage()
    return {
        messages,
        createMessage,
        updateMessageStatus,
        approvedMessages,
        getApprovedMessage,
    };
};
