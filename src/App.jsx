import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Nav from 'react-bootstrap/Nav';
import './App.css';

const mackyData = [
  { id: 1, meno: 'Mia', farba: 'biela', vekCategory: 'mlada', vek: '4 mesiace', plemeno: 'Mix', img: 'https://images.unsplash.com/photo-1652362759797-bc0d168a8cb8?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', popis: 'Malé biele klbko plné lásky.' },
  { id: 2, meno: 'Leo', farba: 'rysava', vekCategory: 'mlada', vek: '7 mesiacov', plemeno: 'Európska', img: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=600&q=80', popis: 'Zvedavý ryšavý prieskumník.' },
  { id: 3, meno: 'Luna', farba: 'siva', vekCategory: 'dospela', vek: '2 roky', plemeno: 'Britská modrá', img: 'https://images.unsplash.com/photo-1703112544215-6aa991a0da84?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', popis: 'Pokojná dáma s krásnymi očami.' },
  { id: 4, meno: 'Oliver', farba: 'strakata', vekCategory: 'dospela', vek: '3 mesiace', plemeno: 'Mix', img: 'https://images.unsplash.com/photo-1529778873920-4da4926a72c2?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', popis: 'Veľký maznák s motýlikom.' },
  { id: 5, meno: 'Bella', farba: 'cierna', vekCategory: 'mlada', vek: '1 rok', plemeno: 'Bombay', img: 'https://images.unsplash.com/photo-1604916287784-c324202b3205?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', popis: 'Elegantná čierna panterka.' },
  { id: 6, meno: 'Charlie', farba: 'biela', vekCategory: 'senior', vek: '9 rokov', plemeno: 'Perzská', img: 'https://images.unsplash.com/photo-1692545219507-f37e87360f5f?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', popis: 'Múdry senior, ktorý miluje spánok.' },
  { id: 7, meno: 'Lily', farba: 'rysava', vekCategory: 'mlada', vek: '5 mesiacov', plemeno: 'Mix', img: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=600&q=80', popis: 'Hravé mačiatko s veľkými ušami.' },
  { id: 8, meno: 'Max', farba: 'siva', vekCategory: 'dospela', vek: '4 roky', plemeno: 'Ruská modrá', img: 'https://images.unsplash.com/photo-1627039644523-feb55ad61365?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', popis: 'Inteligentný a verný spoločník.' },
  { id: 9, meno: 'Coco', farba: 'strakata', vekCategory: 'senior', vek: '11 rokov', plemeno: 'Mix', img: 'https://images.unsplash.com/photo-1494256997604-768d1f608cac?auto=format&fit=crop&w=600&q=80', popis: 'Babička, ktorá hľadá pokojný domov.' },
  { id: 10, meno: 'Simba', farba: 'rysava', vekCategory: 'dospela', vek: '2 roky', plemeno: 'Mainská mývalia', img: 'https://images.unsplash.com/photo-1624477737871-2e6583e7deb0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', popis: 'Veľký kocúr s ešte väčším srdcom.' },
  { id: 11, meno: 'Chloe', farba: 'biela', vekCategory: 'mlada', vek: '10 mesiacov', plemeno: 'Ragdoll', img: 'https://images.unsplash.com/photo-1669940613496-2571f36ea36d?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', popis: 'Modrooká kráska, miluje nosenie na rukách.' },
  { id: 12, meno: 'Felix', farba: 'cierna', vekCategory: 'dospela', vek: '5 rokov', plemeno: 'Európska', img: 'https://images.unsplash.com/photo-1724249106953-0faffd0ce23b?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', popis: 'Klasický čierny kocúr s prenikavým pohľadom.' },
  { id: 13, meno: 'Nala', farba: 'strakata', vekCategory: 'mlada', vek: '8 mesiacov', plemeno: 'Bengálska mix', img: 'https://images.unsplash.com/photo-1640249029702-7ad678dc51cd?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', popis: 'Exotická kráska s množstvom energie.' },
  { id: 14, meno: 'Oscar', farba: 'siva', vekCategory: 'senior', vek: '13 rokov', plemeno: 'Chartreux', img: 'https://images.unsplash.com/photo-1601295617660-d7ce06fdba5b?q=80&w=1466&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', popis: 'Dôstojný pán v najlepších rokoch.' },
  { id: 15, meno: 'Ruby', farba: 'rysava', vekCategory: 'dospela', vek: '3 roky', plemeno: 'Habešská', img: 'https://images.unsplash.com/photo-1699375926323-95c85359e290?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', popis: 'Aktívna a veľmi spoločenská.' },
];

function Sidebar() {
    return (
        <div className="sidebar">
            <div className="sidebar-logo">
                <span>🐾</span>
                <span className="logo-text">Usilovné labky Košice</span>
            </div>
            
            <div className="d-flex flex-column gap-2 mt-4">
                <Link to="/" className="nav-item">
                    <span className="nav-icon"></span>
                    <span className="nav-label">Hlavná stránka</span>
                </Link>
                <Link to="/katalog" className="nav-item">
                    <span className="nav-icon"></span>
                    <span className="nav-label">Hľadajú domov</span>
                </Link>
                <Link to="/dobrovolnictvo" className="nav-item">
                    <span className="nav-icon"></span>
                    <span className="nav-label">Dobrovoľníctvo</span>
                </Link>
                <Link to="/darovat" className="nav-item">
                    <span className="nav-icon"></span>
                    <span className="nav-label">Chcem darovať</span>
                </Link>
            </div>
                <div style={{marginTop: 'auto', padding: '20px', color: 'white', opacity: 0.8, fontSize: '0.8rem'}} className="text-center nav-label">
                kosice@utulok.sk<br/>
                +421 900 123 456
            </div>
        </div>
    );
}
function MobileHeader() {
    const [show, setShow] = useState(false);
    return (
        <>
            <div className="mobile-header">
                <span style={{fontSize: '1.2rem', fontWeight: 'bold', color: '#F39EB6'}}>🐾 Usilovné labky</span>
                <Button variant="light" onClick={() => setShow(true)} style={{fontSize: '1.5rem', padding: '0 10px', border: 'none', background: 'transparent'}}>☰</Button>
            </div>

            <Offcanvas show={show} onHide={() => setShow(false)} placement="end">
                <Offcanvas.Header closeButton>
                    <Offcanvas.Title className="fw-bold" style={{color: '#F39EB6'}}>Menu</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                    <Nav className="flex-column gap-3 text-center">
                        <Link to="/" className="nav-link fs-5" onClick={() => setShow(false)}>🏠 Domov</Link>
                        <Link to="/katalog" className="nav-link fs-5" onClick={() => setShow(false)}>🐱 Hľadajú domov</Link>
                        <Link to="/dobrovolnictvo" className="nav-link fs-5" onClick={() => setShow(false)}>📅 Dobrovoľníctvo</Link>
                        <Link to="/darovat" className="nav-link fs-5 fw-bold text-danger" onClick={() => setShow(false)}>💖 Chcem darovať</Link>
                    </Nav>
                </Offcanvas.Body>
            </Offcanvas>
        </>
    );
}
function Domov() {
  const prveTriMacky = mackyData.slice(0, 3);
  return (
    <div>
      <div className="hero-header text-center d-flex align-items-center justify-content-center">
        <Container>
            <h1 className="display-2 fw-bold mb-4 hero-title">Láska na štyroch labkách</h1>
            <p className="lead mb-5 fw-medium text-white fs-4" style={{textShadow: '1px 1px 4px rgba(0,0,0,0.5)'}}>
                Každá mačička si zaslúži bezpečný a milujúci domov.
            </p>
            <div className="d-flex justify-content-center gap-3">
                <Link to="/katalog"><Button className="btn-pink btn-lg px-5 py-3 shadow">Hľadajú domov</Button></Link>
                <Link to="/darovat"><Button variant="light" className="btn-lg px-5 py-3 fw-bold text-dark shadow" style={{borderRadius: '30px'}}>Prispieť finančne</Button></Link>
            </div>
        </Container>
      </div>
      <Container className="py-5">
          <h2 className="text-center fw-bold mb-5" style={{color: '#F39EB6'}}>Naše posledné prírastky v útulku</h2>
          <Row className="justify-content-center gy-4">
            {prveTriMacky.map((macka) => (
              <Col key={macka.id} xs={12} sm={6} lg={4}>
                 <Card className="custom-card h-100">
                    <div className="card-img-wrapper">
                        <Card.Img variant="top" src={macka.img} className="card-img-top" />
                    </div>
                    <Card.Body className="text-center p-4">
                        <Card.Title className="fw-bold h3">{macka.meno}</Card.Title>
                        <p className="text-muted">{macka.vek}</p>
                        <Link to={`/macka/${macka.id}`}><Button className="btn-pink w-100 mt-2">Detail</Button></Link>
                    </Card.Body>
                 </Card>
              </Col>
            ))}
          </Row>
      </Container>
    </div>
  );
}

function DarovaniePage() {
    const [suma, setSuma] = useState(20);
    const [metoda, setMetoda] = useState('karta');
    const handleDarovat = (e) => {
        e.preventDefault();
        alert(`Ďakujeme! Presmerovanie na platobnú bránu pre sumu ${suma}€ cez ${metoda}.`);
    }
    return (
        <Container className="py-5">
            <Row className="justify-content-center">
                <Col md={8} lg={6}>
                    <Card className="border-0 shadow-lg rounded-4 p-4 p-md-5">
                        <div className="text-center mb-4">
                            <span style={{fontSize: '3rem'}}>💖</span>
                            <h2 className="fw-bold mt-2">Podporte našu prácu</h2>
                            <p className="text-muted">Vaša pomoc premení ich životy.</p>
                        </div>

                        <Form onSubmit={handleDarovat}>
                            <div className="mb-5 text-center">
                                <Form.Label className="fw-bold text-muted mb-3">Suma príspevku</Form.Label>
                                <div className="display-3 fw-bold mb-3" style={{color: '#F39EB6'}}>{suma} €</div>
                                <input 
                                    type="range" 
                                    className="form-range donation-slider w-100" 
                                    min="5" 
                                    max="100" 
                                    step="5" 
                                    value={suma}
                                    onChange={(e) => setSuma(e.target.value)}
                                />
                                <div className="d-flex justify-content-between text-muted small mt-2">
                                    <span>5€</span>
                                    <span>50€</span>
                                    <span>100€</span>
                                </div>
                            </div>
                            <div className="mb-4">
                                <Form.Label className="fw-bold text-muted mb-2">Spôsob platby</Form.Label>
                                <div className="d-flex gap-2 justify-content-center">
                                    <Button 
                                        variant={metoda === 'karta' ? 'secondary' : 'outline-secondary'} 
                                        onClick={() => setMetoda('karta')}
                                        className={`flex-grow-1 rounded-pill ${metoda === 'karta' ? 'bg-dark border-dark' : ''}`}
                                    >
                                        💳 Karta
                                    </Button>
                                    <Button 
                                        variant={metoda === 'prevod' ? 'secondary' : 'outline-secondary'} 
                                        onClick={() => setMetoda('prevod')}
                                        className={`flex-grow-1 rounded-pill ${metoda === 'prevod' ? 'bg-dark border-dark' : ''}`}
                                    >
                                        🏦 Prevod
                                    </Button>
                                </div>
                            </div>
                            <Button type="submit" className="btn-pink w-100 py-3 fs-5 shadow">
                                Darovať {suma} €
                            </Button>
                        </Form>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

function Dobrovolnictvo() {
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [meno, setMeno] = useState("");
    const [priezvisko, setPriezvisko] = useState("");
    const dni = ['Pondelok', 'Utorok', 'Streda', 'Štvrtok', 'Piatok', 'Sobota', 'Nedeľa'];
    const casy = ['09:00', '14:00', '16:00'];
    const handleRezervacia = () => {
        if(!selectedSlot) {
            alert("Najskôr označte termín v kalendári (kliknite na čas).");
            return;
        }
        if(meno.trim() === "" || priezvisko.trim() === "") {
            alert("Prosím, vyplňte vaše Meno a Priezvisko.");
            return;
        }
        alert(`Ďakujeme ${meno} ${priezvisko}! Rezervácia na ${selectedSlot.den} o ${selectedSlot.cas} bola úspešná.`);
        setSelectedSlot(null);
        setMeno("");
        setPriezvisko("");
    }

    return (
        <Container className="py-5">
            <div className="text-center mb-5">
                <h2 className="fw-bold mb-3">Kalendár pre dobrovoľníctvo 🐕</h2>
                <p className="text-muted">Vyberte si termín a zapíšte sa na návštevu.</p>
            </div>

            <Row className="justify-content-center">
                <Col xl={10}>
                    <div className="bg-white p-4 rounded-4 shadow-sm mb-5">
                        <Row className="g-3">
                            {dni.map((den, index) => (
                                <Col key={index} xs={12} md={6} lg>
                                    <div className="text-center mb-3 fw-bold text-pink text-uppercase small">{den}</div>
                                    <div className="d-flex flex-column gap-2">
                                        {casy.map((cas) => {
                                            const isSelected = selectedSlot?.den === den && selectedSlot?.cas === cas;
                                            return (
                                                <div 
                                                    key={cas}
                                                    onClick={() => setSelectedSlot({den, cas})}
                                                    className={`calendar-slot p-2 rounded text-center small ${isSelected ? 'selected' : ''}`}
                                                >
                                                    {cas}
                                                </div>
                                            )
                                        })}
                                    </div>
                                </Col>
                            ))}
                        </Row>
                    </div>

                    <Card className="border-0 shadow-sm p-4 mx-auto" style={{maxWidth: '600px', backgroundColor: '#fff'}}>
                        <h4 className="fw-bold text-center mb-4">Vaše údaje</h4>
                        <Form>
                            <Row>
                                <Col md={6}>
                                    <Form.Group className="mb-3">
                                        <Form.Label className="fw-bold small text-muted">Meno</Form.Label>
                                        <Form.Control 
                                            type="text" 
                                            placeholder="Zadajte meno"
                                            value={meno}
                                            onChange={(e) => setMeno(e.target.value)}
                                            className="bg-light border-0 py-2"
                                        />
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group className="mb-3">
                                        <Form.Label className="fw-bold small text-muted">Priezvisko</Form.Label>
                                        <Form.Control 
                                            type="text" 
                                            placeholder="Zadajte priezvisko"
                                            value={priezvisko}
                                            onChange={(e) => setPriezvisko(e.target.value)}
                                            className="bg-light border-0 py-2"
                                        />
                                    </Form.Group>
                                </Col>
                            </Row>
                            <div className="text-center mt-3">
                                <Button 
                                    className="btn-pink px-5 py-3 w-100 fw-bold shadow-sm" 
                                    onClick={handleRezervacia}
                                >
                                    {selectedSlot ? `Potvrdiť termín: ${selectedSlot.den} ${selectedSlot.cas}` : 'Najskôr vyberte termín v kalendári'}
                                </Button>
                            </div>
                        </Form>
                    </Card>

                </Col>
            </Row>
        </Container>
    );
}

function Katalog() {
    const [filterFarba, setFilterFarba] = useState('vsetky');
    const [filterVek, setFilterVek] = useState('vsetky');
    
    const filtered = mackyData.filter(m => {
        const sediFarba = filterFarba === 'vsetky' || m.farba === filterFarba;
        const sediVek = filterVek === 'vsetky' || m.vekCategory === filterVek;
        return sediFarba && sediVek;
    });

    return (
        <Container className="py-5">
            <h2 className="fw-bold mb-5 text-center display-5" style={{color: '#4A4A4A'}}>Naše mačičky</h2>
            <Row>
                <Col lg={3} className="mb-4">
                    <div className="filter-sidebar">
                        <h4 className="filter-title">🔍 Filter</h4>
                        
                        <Form.Group className="mb-4">
                            <Form.Label className="fw-bold text-muted small">FARBA</Form.Label>
                            <Form.Select 
                                value={filterFarba} 
                                onChange={(e) => setFilterFarba(e.target.value)}
                                className="shadow-sm border-0 bg-light"
                            >
                                <option value="vsetky">Všetky farby</option>
                                <option value="biela">Biela</option>
                                <option value="rysava">Ryšavá</option>
                                <option value="siva">Sivá</option>
                                <option value="cierna">Čierna</option>
                                <option value="strakata">Strakatá</option>
                            </Form.Select>
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label className="fw-bold text-muted small">VEK</Form.Label>
                            <Form.Select 
                                value={filterVek} 
                                onChange={(e) => setFilterVek(e.target.value)}
                                className="shadow-sm border-0 bg-light"
                            >
                                <option value="vsetky">Všetky vekové kategórie</option>
                                <option value="mlada">Mačiatka (do 1 roka)</option>
                                <option value="dospela">Dospelé (1-8 rokov)</option>
                                <option value="senior">Seniori (8+ rokov)</option>
                            </Form.Select>
                        </Form.Group>
                    </div>
                </Col>

                <Col lg={9}>
                    <Row className="gy-4">
                        {filtered.length > 0 ? (
                            filtered.map(m => (
                                <Col key={m.id} xs={12} sm={6} lg={4}>
                                    <Card className="custom-card h-100 border-0 shadow-sm">
                                        <div className="card-img-wrapper">
                                            <Card.Img variant="top" src={m.img} className="card-img-top" />
                                        </div>
                                        <Card.Body className="p-4 text-center d-flex flex-column">
                                            <h3 className="fw-bold mb-1">{m.meno}</h3>
                                            <p className="text-muted small mb-3">{m.plemeno} • {m.vek}</p>
                                            <div className="mt-auto">
                                            <Link to={`/macka/${m.id}`} className="btn btn-pink w-100 rounded-pill fw-bold shadow-sm">
                                             Detail
                                            </Link>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))
                        ) : (
                            <Col xs={12} className="text-center py-5">
                                <h4 className="text-muted">Nenašli sa žiadne mačičky podľa filtra </h4>
                                <Button variant="link" onClick={() => {setFilterFarba('vsetky'); setFilterVek('vsetky')}}>
                                    Zrušiť filter
                                </Button>
                            </Col>
                        )}
                    </Row>
                </Col>
            </Row>
        </Container>
    )
}

function DetailMacky() {
    const { id } = useParams();
    const macka = mackyData.find(p => p.id === parseInt(id));
    
    if(!macka) return <Container className="py-5"><h2>Nenašla sa</h2></Container>;
    
    return (
        <Container className="py-5">
            <Link to="/katalog" className="btn btn-light mb-4 rounded-pill shadow-sm px-4 fw-bold text-pink">
                ← Späť
            </Link>
            
            <Card className="cat-detail-card">
                <Row className="g-0">
                    <Col md={6}>
                        <img src={macka.img} className="cat-detail-img" alt={macka.meno}/>
                    </Col>
                    <Col md={6} className="p-5 d-flex flex-column justify-content-center">
                        <h1 className="display-3 fw-bold mb-2" style={{color: '#F39EB6'}}>{macka.meno}</h1>
                        <p className="lead text-muted mb-5">{macka.popis}</p>
                            <div className="d-flex justify-content-between gap-3 mb-5">
                            <div className="stat-box flex-grow-1">
                                <div className="stat-value">{macka.vek}</div>
                                <div className="stat-label">Vek</div>
                            </div>
                            <div className="stat-box flex-grow-1">
                                <div className="stat-value">Mačka</div> 
                                <div className="stat-label">Pohlavie</div>
                            </div>
                            <div className="stat-box flex-grow-1">
                                <div className="stat-value">{macka.plemeno}</div>
                                <div className="stat-label">Plemeno</div>
                            </div>
                        </div>

                        <Link to={`/adopcia/${macka.id}`}>
                            <button className="btn-adopcia-detail w-100">
                                Mám záujem o adopciu ❤️
                            </button>
                        </Link>
                    </Col>
                </Row>
            </Card>
        </Container>
    )
}

function AdopcnyFormular() {
    const navigate = useNavigate();
    return (
        <Container className="py-5 d-flex justify-content-center">
            <Card className="p-5 border-0 shadow rounded-4" style={{maxWidth: '600px', width: '100%'}}>
                <h2 className="text-center mb-4 fw-bold">Adopčný formulár</h2>
                <Form onSubmit={(e) => { e.preventDefault(); alert("Odoslané!"); navigate('/'); }}>
                    <Form.Group className="mb-3"><Form.Label>Meno</Form.Label><Form.Control required /></Form.Group>
                    <Form.Group className="mb-3"><Form.Label>Email</Form.Label><Form.Control type="email" required /></Form.Group>
                    <Form.Group className="mb-4"><Form.Label>Správa</Form.Label><Form.Control as="textarea" rows={3} /></Form.Group>
                    <Button type="submit" className="btn-pink w-100 py-3">Odoslať</Button>
                </Form>
            </Card>
        </Container>
    )
}

function App() {
  return (
    <Router>
      <Sidebar />
      <MobileHeader />
      <div className="main-content">
          <Routes>
            <Route path="/" element={<Domov />} />
            <Route path="/katalog" element={<Katalog />} />
            <Route path="/macka/:id" element={<DetailMacky />} />
            <Route path="/adopcia/:id" element={<AdopcnyFormular />} />
            <Route path="/dobrovolnictvo" element={<Dobrovolnictvo />} />
            <Route path="/darovat" element={<DarovaniePage />} />
          </Routes>
          
          <footer className="text-center py-4 mt-5 text-muted small">
              © 2025 Usilovné labky Košice | Projekt na UX/UI kurz na TUKE
          </footer>
      </div>
    </Router>
  );
}

export default App;