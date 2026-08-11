//B"H
//Boruch Hashem
//Blessed is He

import type { DashboardTask } from '../../../api/dashboardClient';
import type { StudioReference } from '../../../api/studioAppsClient';
import type { WorkspaceRoot } from '../../../api/workspaceClient';

interface BuildRequestInput {
	appId: string;
	prompt: string;
	name: string;
	framework: string;
	authMode: string;
	dataMode: string;
	references: StudioReference[];
	root: WorkspaceRoot;
}

/**
 * Writes the durable Studio contract. The Awtsmoos renews both outcome and
 * appearance, while Awtsmoos.com asks the bridge to return a living preview
 * whose rounded dark-glass language agrees with the product around it.
 */
export function buildStudioRequest(input: BuildRequestInput) {
	const references = input.references.length
		? input.references.map((item) => `- ${item.type}: ${item.path}`).join('\n')
		: '- No attached references';

	return `Studio app build request.

App id: ${input.appId}
User prompt:
${input.prompt}

Workspace root: ${input.root.path}
Target folder: ${input.name}
Preferred framework: ${input.framework}
Account mode: ${input.authMode}
Data mode: ${input.dataMode}

Attached workspace references:
${references}

Execution contract:
1. Work only inside the target folder under the selected workspace.
2. Treat attached references as read-only context unless the user explicitly asks to modify them.
3. Create every required folder, source file, configuration file, and script.
4. Install dependencies only when required.
5. Run appropriate checks and fix failures.
6. Start the development server on an available localhost port and keep it running.
7. Verify the app responds successfully and renders meaningful content rather than a blank page.
8. Finish with the exact line PREVIEW_URL: http://localhost:<port>.
9. Include a concise summary of files created and verification performed.
10. Preserve the app id in project metadata for future Verrazano services.

Interface contract:
1. Use a near-black charcoal canvas with large rounded application surfaces.
2. Build translucent dark-glass panels with restrained blur, thin white borders, soft inner highlights, and diffused shadows.
3. Use 16–24 pixel corner radii for principal containers and 12–16 pixel radii for controls.
4. Keep typography editorial, spacious, and high-contrast with cool-gray secondary text.
5. Reserve cyan, blue, teal, or violet light for active states, focus, and small atmospheric blooms.
6. Use compact rounded buttons, segmented controls, pills, menus, and popovers; do not introduce square cards or square controls.
7. Keep forms accessible, labels explicit, focus states visible, and controls keyboard usable.
8. Build responsive layouts that preserve rounded surfaces and readable hierarchy on narrow screens.
9. Prefer calm motion: subtle border brightening, blur transitions, and small elevation changes.
10. Let the user prompt override this visual direction only when it explicitly requests another style.`;
}

export function extractPreviewUrl(task?: DashboardTask) {
	if (!task) {
		return '';
	}

	const content = [
		task.result?.summary,
		...(task.logs || []),
		...(task.artifacts || []).map((artifact) => artifact.content)
	].filter(Boolean).join('\n');

	return content.match(/https?:\/\/(?:localhost|127\.0\.0\.1):\d+[^\s)]*/i)?.[0] || '';
}

export function taskToAppStatus(task?: DashboardTask) {
	if (!task) {
		return 'queued';
	}
	if (task.status === 'completed') {
		return extractPreviewUrl(task) ? 'ready' : 'completed';
	}
	if (task.status === 'failed') {
		return 'failed';
	}
	if (task.status === 'running') {
		return 'building';
	}
	return 'queued';
}
