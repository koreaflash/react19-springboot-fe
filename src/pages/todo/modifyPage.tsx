import { useParams } from "react-router";

function ModifyPage() {
    const {tno} = useParams();

    return (
        <div>Modify Page {tno}</div>
    );
}
export default ModifyPage;