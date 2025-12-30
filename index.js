// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel

/*
 * Developed for Anunzio International by Anzul Aqeel
 * Contact +971545822608 or +971585515742
 */

const core = require('@actions/core');
const github = require('@actions/github');

async function run() {
    try {
        const token = core.getInput('token');
        const version = core.getInput('version');

        const octokit = github.getOctokit(token);
        const { owner, repo } = github.context.repo;

        // A full release notes generator is complex (finding last tag, getting commits between).
        // Luckily, GitHub API has a helper for this now!

        console.log(`Generating release notes for version: ${version}`);

        const { data: notes } = await octokit.rest.repos.generateReleaseNotes({
            owner,
            repo,
            tag_name: version
            // target_commitish: 'main' // Optional, defaults to default branch
            // previous_tag_name: 'v1.0.0' // Optional, auto-detected if not provided
        });

        console.log('Notes generated successfully.');
        console.log(notes.body);

        // Create a Draft Release
        await octokit.rest.repos.createRelease({
            owner,
            repo,
            tag_name: version,
            name: `Release ${version}`,
            body: notes.body,
            draft: true,
            prerelease: false
        });

        console.log(`Draft release created for ${version}`);

    } catch (error) {
        core.setFailed(error.message);
    }
}

run();

// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel
