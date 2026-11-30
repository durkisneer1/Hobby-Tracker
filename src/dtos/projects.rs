use sea_orm::prelude::DateTimeWithTimeZone;
use ts_rs::TS;

#[derive(serde::Serialize, serde::Deserialize, TS)]
pub struct ProjectDto {
    #[ts(type = "number")]
    pub id: i64,
    #[ts(type = "string")]
    pub created_at: DateTimeWithTimeZone,
    #[ts(type = "string")]
    pub updated_at: DateTimeWithTimeZone,
    #[ts(type = "string")]
    pub name: String,
}

impl From<crate::models::_entities::projects::Model> for ProjectDto {
    fn from(m: crate::models::_entities::projects::Model) -> Self {
        Self {
            id: m.id,
            created_at: m.created_at,
            updated_at: m.updated_at,
            name: m.name,
        }
    }
}

#[derive(serde::Serialize, serde::Deserialize, TS)]
pub struct CreateProject {
    pub name: String,
}

#[derive(serde::Serialize, serde::Deserialize, TS)]
pub struct UpdateProject {
    pub name: String,
}
