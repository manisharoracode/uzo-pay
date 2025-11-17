import { Button, Col, Container, Row } from "react-bootstrap"
import HexaImage from '../assets/hexa.png'
import ImageFull from '../assets/image.png'
import { ArrrowIcons } from "../assets/svg"

export const PayoutSection = () => {
    return (
        <>
            <section className="payout-section py-5">
                <Container fluid="lg">
                    <Row className="align-items-center">
                        <Col lg={6} className="text-light">
                            <Button className="outline-gradient fs-6">Payout Service Centric</Button>

                            <h1 className="title mt-4">
                                Streamlined for Payout Ease and <br /> Efficiency
                            </h1>

                            <div className="section-row mt-5 d-flex">
                                <div className="glow-line-wrapper">
                                    <div className="spark"></div>
                                    <div className="vertical-line"></div>
                                </div>

                                <div className="ms-4">
                                    <h6 className="section-title ">Comprehensive Documentation</h6>
                                    <p className="section-desc fs-6 light-white">
                                        Access clear, detailed documentation that simplifies integration
                                        and accelerates your payout setup.
                                    </p>

                                    <h5 className="section-faded light-white mt-4">Quick Start SDKs</h5>
                                    <p className="section-faded light-white">
                                        Leverage our ready-to-use SDKs for various programming languages,
                                        enabling quick and smooth payout implementation.
                                    </p>

                                    <h5 className="section-faded light-white mt-4">Sandbox Environment</h5>
                                    <p className="section-faded light-white">
                                        Test and refine your payout integration in a secure sandbox
                                        environment before going live, ensuring a seamless launch.
                                    </p>

                                    <Button className="btn-gradient1 btn-shadow mt-4" style={{borderRadius:".5rem"}}>
                                        Get Started <span className="arrow"><ArrrowIcons /></span>
                                    </Button>
                                </div>
                            </div>
                        </Col>

                        {/* RIGHT SIDE */}
                        <Col lg={6} className="hex-column mt-5 mt-lg-0">
                            <div className="hex-grid">
                                <img src={HexaImage} alt="hexa image" className="img-fluid" />
                            </div>
                        </Col>
                    </Row>
                </Container >
                <div class="hero">
                    <img src={ImageFull} alt="biz settle" className="img-fluid" />
                    <h1 class="text-mask">BizSettle</h1>
                </div>
            </section>
        </>
    )
}