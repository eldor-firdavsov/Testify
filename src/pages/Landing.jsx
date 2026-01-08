import Main from "../components/landingCom/Main.jsx"
import Grammar from "../components/landingCom/Grammar.jsx"
import Group from "../components/landingCom/Group.jsx"
import Feedback from "../components/landingCom/Feedback.jsx" 
import Header from "../components/Header.jsx"







export default function Landing() {
    return (
        <div className="w-screen">
            <Main/>
           <Grammar/>
            <Group/>
            <Feedback/>
        </div>
    )
}