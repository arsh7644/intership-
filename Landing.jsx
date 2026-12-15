import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Button from "../components/Button";
import Slider from "../components/Slider";
import FeatureCard from "../components/FeatureCard";
import SectionTitle from "../components/SectionTitle";

function Landing() {
    const features = [
        {
            title: "Authentication Templates",
            description:
                "Beautiful login and signup forms with real-time validation, error handling, and seamless localStorage integration."
        },
        {
            title: "Authentication Templates",
            description:
                "Beautiful login and signup forms with real-time validation, error handling, and seamless localStorage integration."
        },
        {
            title: "Authentication Templates",
            description:
                "Beautiful login and signup forms with real-time validation, error handling, and seamless localStorage integration."
        },
        {
            title: "Authentication Templates",
            description:
                "Beautiful login and signup forms with real-time validation, error handling, and seamless localStorage integration."
        },
        {
            title: "Authentication Templates",
            description:
                "Beautiful login and signup forms with real-time validation, error handling, and seamless localStorage integration."
        },
        {
            title: "Authentication Templates",
            description:
                "Beautiful login and signup forms with real-time validation, error handling, and seamless localStorage integration."
        }
    ];

    return (
        <>
            <Navbar />

            <div className="content">

                <header className="hero">

                    <div className="hero-text">

                        <h1>
                            Launch your Web Tech practice site in minutes
                        </h1>

                        <p>
                            A clean, modern starter template with Login,
                            Signup, Dashboard, Profile and Logout pages
                            using only HTML/CSS/JS and browser localStorage.
                            Perfect for learning and practicing web
                            development fundamentals.
                        </p>

                        <div className="btns">

                            <Button
                                href="/signup"
                                variant="signup"
                            >
                                Sign Up
                            </Button>

                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => {
                                    window.location.href = "/login";
                                }}
                            >
                                I already have an account
                            </Button>
                        </div>

                    </div>

                    <Slider />

                </header>


                <section
                    className="section"
                    id="about"
                >

                    <SectionTitle>
                        About This Project
                    </SectionTitle>

                    <p style={{ marginBottom: "30px" }}>
                        This comprehensive template is designed for
                        students and developers to practice modern
                        <br />
                        web fundamentals including responsive layouts,
                        accessible forms, client-side state management,and
                        <br />
                        component architecture and authentication flows
                        without any frameworks or complex build process.
                    </p>

                    <div className="about-box">
                        Single-file pages you can open directly in any modern browser.
                    </div>

                    <div className="about-box">
                        Single-file pages you can open directly in any modern browser.
                    </div>

                    <div className="about-box">
                        Single-file pages you can open directly in any modern browser.
                    </div>

                    <div className="about-box">
                        Single-file pages you can open directly in any modern browser.
                    </div>

                    <div className="about-box">
                        Single-file pages you can open directly in any modern browser.
                    </div>

                    <div className="about-box">
                        Single-file pages you can open directly in any modern browser.
                    </div>

                </section>


                <section
                    className="section"
                    id="services"
                >

                    <SectionTitle level={2}>
                        What's Included
                    </SectionTitle>

                    <div className="grid2">

                        {features.map((feature, index) => (
                            <FeatureCard
                                key={index}
                                title={feature.title}
                                description={feature.description}
                            />
                        ))}

                    </div>

                </section>

            </div>

            <Footer />
        </>
    );
}

export default Landing;