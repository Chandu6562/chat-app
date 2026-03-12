import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { MessageCircle } from "lucide-react";

import Sidebar from "@/components/chat/Sidebar";
import ChatWindow from "@/components/chat/ChatWindow";

import { auth, db } from "@/firebase/firebase";
import { updateDoc, doc } from "firebase/firestore";

import {
  collection,
  query,
  onSnapshot,
  addDoc,
  orderBy,
  serverTimestamp,
  where,
  getDocs
} from "firebase/firestore";

import { onAuthStateChanged, signOut } from "firebase/auth";

const Chat = () => {

  const navigate = useNavigate();

  const [activeConversation,setActiveConversation] = useState(null);
  const [activeUser, setActiveUser] = useState(null);
  const [currentUser,setCurrentUser] = useState(null);
  const [users,setUsers] = useState([]);
  const [messages,setMessages] = useState([]);
  const [showSidebar,setShowSidebar] = useState(true);

  // detect logged in user
  useEffect(()=>{

    const unsubscribe = onAuthStateChanged(auth,(user)=>{

      if(!user){
        navigate("/");
      }else{
        setCurrentUser(user);
      }

    });

    return ()=>unsubscribe();

  },[]);


  // load users from firestore
  useEffect(() => {

  if (!currentUser) return;

  const usersRef = collection(db, "users");

  const unsubscribe = onSnapshot(usersRef, async (snapshot) => {

    // get all users
    const usersList = snapshot.docs
      .map(doc => ({
        id: doc.id,
        username: doc.data().username,
        online: doc.data().online || false
      }))
      .filter(user => user.id !== currentUser.uid);

    // get chats of current user
    const chatsQuery = query(
      collection(db, "chats"),
      where("participants", "array-contains", currentUser.uid)
    );

    const chatSnapshot = await getDocs(chatsQuery);

    const chats = chatSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    // merge users + chats
    const merged = usersList.map(user => {

      const chat = chats.find(c =>
        c.participants.includes(user.id)
      );

      return {
        ...user,
        lastMessage: chat?.lastMessage || "Start chatting",
        lastMessageTime: chat?.lastMessageTime || null,
        unread: 0
      };

    });

    setUsers(merged);

  });

  return () => unsubscribe();

}, [currentUser]);


  // open or create chat
  const handleSelectConversation = useCallback(async(userId)=>{

  const selectedUser = users.find(u => u.id === userId);
  setActiveUser(selectedUser);

    if(!currentUser) return;

    const q = query(
    collection(db, "chats"),
    where("participants", "array-contains", currentUser.uid),
  )

    const snapshot = await getDocs(q);

    let chatId = null;

    snapshot.forEach(doc=>{
      const data = doc.data();
      if(data.participants.includes(userId)){
        chatId = doc.id;
      }
    });

    if(!chatId){
      const newChat = await addDoc(collection(db,"chats"),{
        participants:[currentUser.uid,userId],
        createdAt: serverTimestamp()
      });

      chatId = newChat.id;
    }

    setActiveConversation(chatId);
    setShowSidebar(false);

  },[currentUser,users]);


  // load messages
  useEffect(()=>{

    if(!activeConversation) return;

    const q = query(
      collection(db,"chats",activeConversation,"messages"),
      orderBy("createdAt")
    );

    const unsubscribe = onSnapshot(q,(snapshot)=>{

      const msgs = snapshot.docs.map(doc=>({
        id: doc.id,
        ...doc.data()
      }));

      setMessages(msgs);

    });

    return ()=>unsubscribe();

  },[activeConversation]);


  const handleSendMessage = useCallback(
  async (text) => {
    if (!activeConversation || !currentUser) return;

    try {
      const messageData = {
        senderId: currentUser.uid,
        text: text,
        createdAt: serverTimestamp(),
      };

      // Add message
      await addDoc(
        collection(db, "chats", activeConversation, "messages"),
        messageData
      );

      // Update last message in chat document
      await updateDoc(doc(db, "chats", activeConversation), {
        lastMessage: text,
        lastMessageTime: serverTimestamp(),
      });

    } catch (error) {
      console.error("Error sending message:", error);
    }
  },
  [activeConversation, currentUser]
);


  const handleLogout = async ()=>{
    await signOut(auth);
    navigate("/");
  };


  const handleBack = ()=>{
    setShowSidebar(true);
    setActiveConversation(null);
  };


  return (

    <div className="flex h-screen overflow-hidden">

      {/* sidebar */}

      <div className={`${showSidebar ? "flex" : "hidden"} lg:flex w-full lg:w-80 xl:w-96 flex-shrink-0 border-r border-border/30 flex-col`}>

        <Sidebar
          conversations={users}
          activeConversation={activeConversation}
          onSelectConversation={handleSelectConversation}
          onLogout={handleLogout}
        />

      </div>


      {/* chat window */}

      <div className={`${!showSidebar ? "flex" : "hidden"} lg:flex flex-1 flex-col min-w-0`}>

        {activeConversation ? (

          <ChatWindow
            conversation={activeUser}
            messages={messages}
            currentUserId={currentUser?.uid}
            onSendMessage={handleSendMessage}
            onBack={handleBack}
          />

        ) : (

          <div className="flex flex-col items-center justify-center flex-1 text-muted-foreground">

            <MessageCircle className="w-16 h-16 mb-4 text-primary/30"/>

            <h2 className="text-xl font-semibold text-foreground/60">
              Select a user
            </h2>

            <p className="mt-1 text-sm">
              Choose someone from the sidebar to start chatting
            </p>

          </div>

        )}

      </div>

    </div>

  );

};

export default Chat;