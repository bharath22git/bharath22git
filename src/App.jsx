import React , {useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'


function App() {

  const json = {
    "rows": [
      {
        "id": "electronics",
        "label": "Electronics",
        "value": 1400, //this value needs to be calculated from the children values (800+700)
        "children": [
          {
            "id": "phones",
            "label": "Phones",
            "value": 800
          },
          {
            "id": "laptops",
            "label": "Laptops",
            "value": 700
          }
        ]
      },
      {
        "id": "furniture",
        "label": "Furniture",
        "value": 1000, //this need to be calculated from the children values (300+700)
        "children": [
          {
            "id": "tables",
            "label": "Tables",
            "value": 300
          },
          {
            "id": "chairs",
            "label": "Chairs",
            "value": 700
          }
        ]
      }
    ]
  };
  const[data,setData] = useState(json.rows);

  console.log(data);
  const [inputValues, setInputValues] = useState({});

  const handleInputChange = (e, id) => {
    setInputValues({
      ...inputValues,
      [id]: e.target.value
    });
  };

 const updateParentValueProportionally = (parentId) => {
        // Get value from state input store
        const newValueInput = inputValues[parentId];
        const newValue = parseFloat(newValueInput) || 0;

        setData(prevData => {
            return prevData.map(parentRow => {
                if (parentRow.id === parentId) {
                    const currentTotal = parentRow.value; // The value *before* this update

                    if (currentTotal === 0) return { ...parentRow, value: parentRow.value+newValue
                    }; 

                    // Calculate new child values based on their current contribution percentage
                    const updatedChildren = parentRow.children.map(childRow => {
                        const newChildValue = childRow.value+(newValue/2)

                        return { ...childRow, value: newChildValue };
                    });

                    // Return the updated parent object with the new total and new child values
                    return {
                        ...parentRow,
                        value: newValue, // Set directly to the input value
                        children: updatedChildren
                    };
                }
                return parentRow;
            });
        });

        // Clear the input field in a separate state update
        setInputValues({ ...inputValues, [parentId]: '' });
    };

  const updateChildAllocation = (parentId, childId) => {
    const allocationPercent = parseFloat(inputValues[childId]) || 0;

    setData(prevData => {
      return prevData.map(parentRow => {
        if (parentRow.id === parentId) {

          // 1. Update the target child's value
          const updatedChildren = parentRow.children.map(childRow => {
            if (childRow.id === childId) {
              const increaseAmount = childRow.value * (allocationPercent / 100);
              return {
                ...childRow,
                value: childRow.value + increaseAmount
              };
            }
            return childRow;
          });

          // 2. Recalculate parent total
          const newParentValue = updatedChildren.reduce((sum, child) => sum + child.value, 0);

          // 3. Return NEW parent object with updated children and value
          return {
            ...parentRow,
            value: newParentValue,
            children: updatedChildren
          };
        }
        return parentRow;
      });
    });

    // Clear the input field after successful update (optional)
    setInputValues({ ...inputValues, [childId]: '' });
  };
  const updateChildValue = (parentId, childId) => {
    const allocationValue = parseFloat(inputValues[childId]) || 0;
    setData(prevData => {
      return prevData.map(parentRow => {
        if (parentRow.id === parentId) {
          const updatedChildren = parentRow.children.map(childRow => {
            if (childRow.id === childId) {
              return { ...childRow, value: childRow.value+ allocationValue
               };
            }
            return childRow;
          });

          const newParentValue = updatedChildren.reduce((sum, child) => sum + child.value, 0);

          return {
            ...parentRow,
            value: newParentValue,
            children: updatedChildren
          };
        }
        return parentRow;
      });
    });
    setInputValues({ ...inputValues, [childId]: '' });
  };
  return (
    <>
      <div>
        
        <table >
          <thead>
            <tr>
              <th>Label</th>
              <th>Value</th>
              <th>Input</th>
              <th>Allocation %</th>
              <th>Allocation Val</th>
              <th>Variance %</th>
            </tr>
          </thead>
          <tbody>
            {data.map((parentRow) => (
              <React.Fragment key={parentRow.id}>
                {/* Render the parent row */}
                <tr>
                  <td>{parentRow.label}</td>
                  <td>{parentRow.value}</td>
                  <td>
                    <input
                      type="number"
                      value={inputValues[parentRow.id] || ''}
                      onChange={(e) => handleInputChange(e, parentRow.id)}
                    />
                  </td>
                  <td><button label= "button1" onClick={()=> updateParentValueProportionally(parentRow.id)}>button1</button></td>
                  <td><button label= "button2">button2</button></td>
                  <td> 0%</td>
                </tr>

                {/* Render the child rows immediately following the parent */}
                {parentRow.children && parentRow.children.map((childRow) => (
                  <tr key={childRow.id}>
                    {/* Indent the child label for better visual hierarchy */}
                    <td style={{ paddingLeft: '20px' }}>--{childRow.label}</td>
                    <td>{childRow.value}</td>
                    <td>
                      <input
                        type="number"
                        value={inputValues[childRow.id] || ''}
                        onChange={(e) => handleInputChange(e, childRow.id)}
                      /> 
                    </td>
                    <td><button label= "button1" onClick={()=> updateChildAllocation(parentRow.id, childRow.id, inputValues)}>button1</button></td>
                    <td><button label= "button2" onClick={()=> updateChildValue(parentRow.id,childRow.id, inputValues)}>button2</button></td>
                    <td> 0%</td>
                  </tr>
                ))}
              </React.Fragment>
            ))}
        </tbody>

      </table>
        
      </div>
    </>
  )
}


export default App
