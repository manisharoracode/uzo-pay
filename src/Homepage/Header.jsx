import { useState } from "react";
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { ArrrowIconsSmall } from "../assets/svg";

export const Header = () => {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Container>
                <div className="navbar-container text-white mt-3">
                    <Navbar expand="lg" className="py-2 px-5">
                        <Navbar.Brand className="text-white fw-bold fs-5">UzOPay</Navbar.Brand>
                        <Navbar.Toggle aria-controls="main-nav" />
                        <Navbar.Collapse id="main-nav">
                            <Nav className="ms-auto gap-4 fs-6">
                                <Nav.Link className="nav-item-custom active">Home</Nav.Link>
                                <NavDropdown
                                    title={
                                        <span className="dropdown-title">
                                            AI Banking
                                            <span className={`dropdown-icon ${open ? "rotate" : ""}`}>
                                            <ArrrowIconsSmall
                                                
                                            />
                                            </span>
                                        </span>
                                    }
                                    id="ai-banking-dropdown"
                                    className="nav-item-custom"
                                    onToggle={() => setOpen(!open)}
                                >
                                    <NavDropdown.Item>Overview</NavDropdown.Item>
                                    <NavDropdown.Item>AI Security</NavDropdown.Item>
                                    <NavDropdown.Item>AI Automation</NavDropdown.Item>
                                    <NavDropdown.Item>API Docs</NavDropdown.Item>
                                </NavDropdown>
                                <Nav.Link className="nav-item-custom">Payments</Nav.Link>
                                <Nav.Link className="nav-item-custom">Payouts</Nav.Link>
                                <Nav.Link className="nav-item-custom">Payroll</Nav.Link>
                                <Nav.Link className="nav-item-custom">Contact Us</Nav.Link>
                            </Nav>
                        </Navbar.Collapse>
                    </Navbar>
                </div>
            </Container>
        </>
    )
}