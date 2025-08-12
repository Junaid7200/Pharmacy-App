import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Navbar, Card, Table, Button, Form, Modal } from 'react-bootstrap';

// Configure axios defaults
// Configure axios for API calls
axios.defaults.headers.post['Content-Type'] = 'application/json';
axios.defaults.headers.put['Content-Type'] = 'application/json';
axios.defaults.withCredentials = false;

const API_URL = '/api'; // Set static URL

function App() {
  const [medicines, setMedicines] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentMedicine, setCurrentMedicine] = useState({
    name: '',
    description: '',
    price: '',
    stock: ''
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const response = await axios.get(`${API_URL}/medicines/`);
      setMedicines(response.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentMedicine({ name: '', description: '', price: '', stock: '' });
  };

  const handleShowModal = () => {
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentMedicine({
      ...currentMedicine,
      [name]: value
    });
  };

  const handleAddMedicine = async () => {
    try {
      // Validate form data
      if (!currentMedicine.name || !currentMedicine.description || !currentMedicine.price || !currentMedicine.stock) {
        alert('Please fill in all fields');
        return;
      }
      
      // Convert price and stock to numbers
      const medicineData = {
        ...currentMedicine,
        price: parseFloat(currentMedicine.price),
        stock: parseInt(currentMedicine.stock, 10)
      };
      
      console.log('Submitting medicine data:', medicineData);
      console.log('API URL:', API_URL);
      
      if (isEditing) {
        const response = await axios.put(`${API_URL}/medicines/${currentMedicine.id}/`, medicineData);
        console.log('Edit response:', response.data);
      } else {
        const response = await axios.post(`${API_URL}/medicines/`, medicineData);
        console.log('Add response:', response.data);
      }
      
      fetchMedicines();
      handleCloseModal();
    } catch (error) {
      console.error('Error saving medicine:', error);
      console.error('Error details:', error.response ? error.response.data : 'No response data');
      alert('Failed to save medicine. See console for details.');
    }
  };

  const handleEdit = (medicine) => {
    setCurrentMedicine(medicine);
    setIsEditing(true);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await axios.delete(`${API_URL}/medicines/${id}/`);
        fetchMedicines();
      } catch (error) {
        console.error('Error deleting medicine:', error);
      }
    }
  };

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand>Pharmacy Management System</Navbar.Brand>
        </Container>
      </Navbar>

      <Container>
        <Row className="mb-3">
          <Col>
            <Button variant="primary" onClick={handleShowModal}>
              Add New Medicine
            </Button>
          </Col>
        </Row>

        <Card>
          <Card.Header as="h5">Medicines Inventory</Card.Header>
          <Card.Body>
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {medicines.map((medicine) => (
                  <tr key={medicine.id}>
                    <td>{medicine.name}</td>
                    <td>{medicine.description}</td>
                    <td>${medicine.price}</td>
                    <td>{medicine.stock}</td>
                    <td>
                      <Button variant="info" size="sm" className="me-2" onClick={() => handleEdit(medicine)}>
                        Edit
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => handleDelete(medicine.id)}>
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      </Container>

      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>{isEditing ? 'Edit Medicine' : 'Add New Medicine'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="medicineName">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={currentMedicine.name}
                onChange={handleInputChange}
                placeholder="Enter medicine name"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="medicineDescription">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={currentMedicine.description}
                onChange={handleInputChange}
                placeholder="Enter description"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="medicinePrice">
              <Form.Label>Price</Form.Label>
              <Form.Control
                type="number"
                name="price"
                value={currentMedicine.price}
                onChange={handleInputChange}
                placeholder="Enter price"
                step="0.01"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="medicineStock">
              <Form.Label>Stock</Form.Label>
              <Form.Control
                type="number"
                name="stock"
                value={currentMedicine.stock}
                onChange={handleInputChange}
                placeholder="Enter stock quantity"
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
          <Button variant="primary" onClick={handleAddMedicine}>
            {isEditing ? 'Update' : 'Save'}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default App;
