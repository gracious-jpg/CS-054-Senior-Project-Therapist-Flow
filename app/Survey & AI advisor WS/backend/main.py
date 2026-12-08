from fastapi import FastAPI
from pydantic import BaseModel, Field
from advisor import make_action_plan

app = FastAPI()


class SurveySubmission(BaseModel):
    energy: int = Field(ge=0, le=10)
    stress: int = Field(ge=0, le=10)
    manageability: int = Field(ge=0, le=10)
    motivation: int = Field(ge=0, le=10)
    written_response: str


class SurveyResult(BaseModel):
    action_plan: str


@app.post("/api/survey", response_model=SurveyResult)
def submit_survey(survey: SurveySubmission) -> SurveyResult:
    action_plan = make_action_plan(
        survey.written_response,
        survey.energy,
        survey.stress,
        survey.manageability,
        survey.motivation,
    )
    return SurveyResult(action_plan=action_plan)
