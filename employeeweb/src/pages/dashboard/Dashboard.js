const Dashboard = () => {

    import { useEffect, useState } from "react";
    import Container from "react-bootstrap/Container";

    const Dashboard = () => {
        const [employees, setEmployees] = useState([]);

        useEffect(() => {
            const fetchEmployees = async () => {
                try {
                    const response = await fetch("http://localhost:8080/api/employees");
                    const data = await response.json();
                    setEmployees(data);
                } catch (error) {
                    console.log("Error fetching employees:", error.message);
                }   
            };
            fetchEmployees();
        }, []); 



    return (
        <>
        <Container className="mt-5">

        </Container>

        </>
    )
}

export default Dashboard;