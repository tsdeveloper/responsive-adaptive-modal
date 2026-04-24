import './App.css'

function App() {
    return (
        <>
            <section className="modal">
            <div className="modal__title">
                <h2>
                    Attempt Successful
                </h2>
            </div>
            <div className="modal__body">
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Architecto assumenda at aut blanditiis, corporis deserunt distinctio fugiat id nihil
                </p>
            </div>
            <div className="modal__actions">
                <a href="#" className="modal__actions--links">
                    Cancel
                </a>
                <a href="#" className="modal__actions--links">
                    View Details
                </a>
            </div>
            </section>
        </>
    )
}

export default App
