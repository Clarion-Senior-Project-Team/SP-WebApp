/*
npm install
cd .\SP-WebApp-develop
npm run dev 
*/

import "./home.css";
import Calendar from "./calendar";

const Home = () => {
    return (
        <div className="screenParentDiv">

            <h1>Welcome, Taelyn!</h1>

            <div className="dashboard-layout">

                {/* Calendar */}
                <section className="calendar-panel">
                    <Calendar />
                </section>

                {/* Right side of dashboard */}
                <div className="dashboard-sidebar">

                    {/* My Hours */}
                    <section className="my-hours">
                        <h2>My Hours:</h2>

                        <div className="pay-section">
                            <h3>This week (Nov 2 - 6)</h3>
                            <p>Entered: 0.00</p>
                        </div>

                        <div className="pay-section">
                            <h3>Last Week (Oct 26 - Oct 30)</h3>
                            <p>Entered: 0.00</p>
                        </div>
                    </section>

                    {/* Calendar Color Key */}
                    <section className="calendar-key">

                        <h3>Calendar Key:</h3>

                        <div className="key-item">
                            <span className="key-color today-color"></span>
                            <span>Today</span>
                        </div>

                        <div className="key-item">
                            <span className="key-color pay-period-color"></span>
                            <span>Current pay period</span>
                        </div>

                        {/*
                        <div className="key-item">
                            <span className="key-color deadline-color"></span>
                            <span>Enter Hours/Payday</span>
                        </div>
                        */}

                        <div className="key-item">
                            <span className="key-color payday-color"></span>
                            <span>Enter Hours/Payday</span>
                        </div>

                    </section>

                </div>
            </div>
        </div>
    );
};

export default Home;
