import { Suspense, useState, useTransition } from "react"
import FetchTodo from "./use/with Use/components/FetchTodo"
import Card from "./Use Context/Without Use/Components/Card"
import Theme from "./Use Context/Without Use/Components/Theme"
import Form from "./useFormStatus/Components/Form"
import Count from "./useActionState/Components/Count"
import Home from "./useTransition/Componens/Home"
import Posts from "./useTransition/Componens/Posts"
import Contact from "./useTransition/Componens/Contact"


const App = () =>   
  {

    const [activeTab, setActiveTab] = useState("home");
    const [ispending, startTransition] = useTransition();
    
    const handleTabChange = (tab: any) => {
      startTransition( () => {
        setActiveTab(tab);
      })
    }

    const renderContent = () => {
      switch (activeTab) {
        case 'home':
          return <Home />;
        case 'contact':
          return <Contact />;
        case 'posts':
          return <Posts />;
        default:
          return <Home />;
      }
    }


  return (
      // <Suspense>
      //   <FetchTodo />
      // </Suspense>
      // <Theme />
      <div>
        {/* <Form /> */}
        {/* <Form /> */}
        {/* <Count /> */}
        <div className="tabs">
          <button className="border-2 p-2" onClick={() => handleTabChange("home")}>Home</button>
          <button className="border-2 p-2" onClick={() => handleTabChange("contact")}>Contact</button>
          <button className="border-2 p-2" onClick={() => handleTabChange("posts")}>Posts</button>
        </div>

        {ispending && <p>Loading.....</p>}

        <div className="content">
          {renderContent()}
        </div>
      </div>
  )
}

export default App