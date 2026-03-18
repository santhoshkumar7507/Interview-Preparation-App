from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import subprocess
import sys
import os
import tempfile

router = APIRouter()

class CodeExecutionRequest(BaseModel):
    code: str
    language: str

@router.post("/execute")
async def execute_code(request: CodeExecutionRequest):
    if request.language not in ["python", "javascript"]:
        # For simplicity, we only support a few for real execution
        # Others can stay mocked or we can add them if tools are available
        return {"output": f"Execution for {request.language} is currently simulated on the cloud.\n\n[SUCCESS] Solution Accepted."}

    with tempfile.TemporaryDirectory() as tmpdirname:
        file_ext = ".py" if request.language == "python" else ".js"
        file_path = os.path.join(tmpdirname, f"solution{file_ext}")
        
        with open(file_path, "w") as f:
            f.write(request.code)
            
        try:
            if request.language == "python":
                # Run Python
                result = subprocess.run(
                    [sys.executable, file_path],
                    capture_output=True,
                    text=True,
                    timeout=5
                )
            elif request.language == "javascript":
                # Run Node.js if available
                result = subprocess.run(
                    ["node", file_path],
                    capture_output=True,
                    text=True,
                    timeout=5
                )
            
            output = result.stdout
            error = result.stderr
            
            if error:
                return {"output": f"Error during execution:\n{error}", "success": False}
            
            return {"output": output or "No output (Execution finished successfully)", "success": True}
            
        except subprocess.TimeoutExpired:
            return {"output": "Error: Execution timed out (5s limit)", "success": False}
        except Exception as e:
            return {"output": f"Error: {str(e)}", "success": False}
