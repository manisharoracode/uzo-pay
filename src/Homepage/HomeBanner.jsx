import { Button, Col, Container, Row } from "react-bootstrap"
import { ArrrowIcons } from "../assets/svg"
import PikasoImg from "../assets/pikaso.png"
import { Header } from "./Header"

export const HomeBanner = () => {
    return (
        <>
        
            <Container  className="vh-100">
                <Header />
                <Row className="align-items-center justify-content-center content-box">
                    <Col xl="6" className="text-center text-md-start">
                        <span type="button" className="outline-gradient fs-6">Pay Smart. Pay Fast</span>
                        <h1 className="display-4 fw-bold mt-4 gradient-text">
                            End-to-End Payout & Payroll <br />
                            <span className="gradient-text">Solutions for Digital Era.</span>
                        </h1>
                        <p className="text-light2 mt-3 fs-6  ">
                            Optimize transactions and payouts with our secure, efficient
                            payment gateway solution, ensuring smooth operations.
                        </p>

                        <div className="d-flex justify-content-center justify-content-md-start gap-3 mt-4">
                            <Button className="outline-gradient btn-shadow">Reach out <ArrrowIcons /></Button>
                            <Button className="btn-gradient1 btn-shadow">Get Started <ArrrowIcons /></Button>
                        </div>
                    </Col>
                    <Col xl="6" className="position-relative mt-5 mt-md-0">
                        <img src={PikasoImg} className="img-fluid drop-shadow-[0_0_40px_rgba(168,85,247,0.6)]" alt="Robot" />
                        <div className="floating-tag top-25 end-0 me-3 mt-2">
                            Sales Product Screening
                        </div>

                        <div className="floating-tag bottom-50 start-0 ms-3">
                            Payout process
                        </div>

                        <div className="floating-tag bottom-40 end-0 me-3 mb-2">
                            Transactions
                        </div>
                    </Col>

                </Row>
            </Container>
        </>
    )
}