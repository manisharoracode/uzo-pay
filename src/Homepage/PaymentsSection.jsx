import { Button, Card, Col, Container, Row } from "react-bootstrap"
import { ArrowDownIcons } from "../assets/svg";

export const PaymentsSection = () => {

  

    return (
        <>
            <div className="payments-section">
                <Container>
                    <Row className="align-items-center py-5">
                        <Col md={6} className="text-white">
                            <Button className="outline-gradient">
                                Reliable, and Efficient
                            </Button>
                            <h2 className="mt-4 fw-bolder1 display-6">
                                Simplify the <br /> payments process
                            </h2>
                            <p classisnfo="text-light mt-3 fs-6">
                                Tools crafted to simplify and enhance your payout processes.
                            </p>
                        </Col>

                        {/* RIGHT SIDE */}
                        <Col md={6} className="outline-border-box">
                            <Row>
                                <Col md={6} style={{ padding: "2rem" }}>
                                    <div className="firstflowCard">
                                        <div className="d-flex align-items-center mb-2">
                                            <div className="placeholderIcon me-2"></div>
                                            <div className="placeholderLine"></div>
                                        </div>
                                        <div className="placeholderLineShort"></div>
                                    </div>
                                    <div className="d-flex justify-content-center"><ArrowDownIcons /></div>
                                    <Card className="highlightCard">
                                        <Card.Body className="d-flex align-items-center gap-3">
                                            <div className="purpleIcon"></div>
                                            <p className="m-0 text-white">Sandbox Environment</p>
                                        </Card.Body>
                                    </Card>
                                    <div className="d-flex justify-content-center"><ArrowDownIcons /></div>
                                    <div className="firstflowCard">
                                        <div className="d-flex align-items-center mb-2">
                                            <div className="placeholderIcon me-2"></div>
                                            <div className="placeholderLine"></div>
                                        </div>
                                        <div className="placeholderLineShort"></div>
                                    </div>
                                </Col>

                                {/* RIGHT PANEL */}
                                <Col md={6} style={{ padding: "2rem 0 2rem 2rem" }}>
                                    <Card className="rightPanel">
                                        <Card.Body>
                                            <div className="d-flex align-items-start gap-3 mb-4">
                                                <div className="purpleIcon"></div>
                                                <h4 className="m-0 text-white">Quick Start SDKs</h4>
                                            </div>

                                            <h6 className=" text-white">Programming Languages</h6>
                                            <Card className="skeletonCardSm"></Card>

                                            <h6 className=" mt-4 text-white">Sandbox Environment</h6>
                                            <Card className="skeletonCardSm skeletonCardSm2 text-white">Environment Setup</Card>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                </Container>
            </div>
            <div className="glowing-section py-5 text-center text-md-start">
                <Container>
                    <h1 className="fs-7">
                        <span className="glow-text text-center">
                            We focus on your finances,<br />
                            you focus on what matters<br />
                            most. You</span>r finance our pride,<br /> Always Safe & Reliable.
                    </h1>
                </Container>
            </div>
        </>
    )
}