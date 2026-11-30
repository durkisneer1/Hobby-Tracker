#![allow(elided_lifetimes_in_paths)]
#![allow(clippy::wildcard_imports)]
pub use sea_orm_migration::prelude::*;
mod m20220101_000001_users;

mod m20261113_075322_issues;
mod m20261121_181530_add_completed_to_issues;
mod m20261127_182117_projects;
mod m20261127_212203_add_projects_ref_to_issues;
mod m20261129_235152_give_projects_names;
pub struct Migrator;

#[async_trait::async_trait]
impl MigratorTrait for Migrator {
    fn migrations() -> Vec<Box<dyn MigrationTrait>> {
        vec![
            Box::new(m20220101_000001_users::Migration),
            Box::new(m20261113_075322_issues::Migration),
            Box::new(m20261121_181530_add_completed_to_issues::Migration),
            Box::new(m20261127_182117_projects::Migration),
            Box::new(m20261127_212203_add_projects_ref_to_issues::Migration),
            Box::new(m20261129_235152_give_projects_names::Migration),
            // inject-above (do not remove this comment)
        ]
    }
}
