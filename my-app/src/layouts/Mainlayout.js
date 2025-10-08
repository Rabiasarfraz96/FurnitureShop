import Header from "../components/Header";
import Footer from "../components/Footer";

function Mainlayout(props) {    

    return (
        <>
            <Header />                          
            {props.children}
            <Footer />
        </>
    );
}
export default Mainlayout;